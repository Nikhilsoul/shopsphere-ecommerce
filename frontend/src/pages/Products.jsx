import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

import ProductCard from "../components/ProductCard";

import {
    getProducts,
    getCategories
} from "../services/productService";

function Products() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [searchParams, setSearchParams] = useSearchParams();
    const urlSearch = searchParams.get("search") || "";
    const [search, setSearch] = useState(urlSearch);
    const [category, setCategory] = useState("");
    const [sort, setSort] = useState("newest");

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        totalProducts: 0,
        totalPages: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch categories
    useEffect(() => {

        const fetchCategories = async () => {

            try {

                const response = await getCategories();

                setCategories(response.data);

            } catch (error) {
                console.error("Category error:", error);
            }
        };

        fetchCategories();

    }, []);

    useEffect(() => {
    setSearch(urlSearch);
    setPage(1);
    }, [urlSearch]);

    // Fetch products
    useEffect(() => {

        const fetchProducts = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await getProducts({
                    page,
                    limit: 8,
                    search,
                    category,
                    sort,
                    minPrice: minPrice || undefined,
                    maxPrice: maxPrice || undefined
                });

                setProducts(response.products);
                setPagination({
                    totalProducts: response.totalProducts,
                    totalPages: response.totalPages
                });

            } catch (error) {

                console.error(error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load products."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProducts();

    }, [page, search, category, sort, minPrice, maxPrice]);

const resetFilters = () => {
    setSearch("");
    setSearchParams({}, { replace: true });
    setCategory("");
    setSort("newest");
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
};

    return (
        <main className="products-page">

            <div className="products-header">

                <span className="section-tag">
                    SHOP OUR COLLECTION
                </span>

                <h1>Explore Products</h1>

                <p>
                    Discover products that match your lifestyle.
                </p>

            </div>

            <div className="products-toolbar">

                <div className="search-box">
                    <Search size={19} />

                    <input
                        type="search"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => {
                            const value = e.target.value;

                            setSearch(value);
                            setPage(1);

                            if (value.trim()) {
                                setSearchParams(
                                    { search: value },
                                    { replace: true }
                                );
                            } else {
                                setSearchParams({}, { replace: true });
                            }
                        }}
                    />
                </div>

                <select
                    value={sort}
                    onChange={(e) => {
                        setSort(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="newest">Newest First</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating_desc">Highest Rated</option>
                </select>

            </div>

            <div className="products-layout">

                <aside className="filter-sidebar">

                    <div className="filter-title">
                        <SlidersHorizontal size={19} />
                        <h3>Filters</h3>
                    </div>

                    <div className="filter-group">

                        <h4>Categories</h4>

                        <label className="filter-option">
                            <input
                                type="radio"
                                name="category"
                                checked={category === ""}
                                onChange={() => {
                                    setCategory("");
                                    setPage(1);
                                }}
                            />
                            All Categories
                        </label>

                        {categories.map((item) => (

                            <label
                                className="filter-option"
                                key={item}
                            >
                                <input
                                    type="radio"
                                    name="category"
                                    checked={category === item}
                                    onChange={() => {
                                        setCategory(item);
                                        setPage(1);
                                    }}
                                />

                                {item}
                            </label>

                        ))}

                    </div>

                    <div className="filter-group">

                        <h4>Price Range (₹)</h4>

                        <input
                            className="price-input"
                            type="number"
                            min="0"
                            placeholder="Minimum price"
                            value={minPrice}
                            onChange={(e) => {
                                setMinPrice(e.target.value);
                                setPage(1);
                            }}
                        />

                        <input
                            className="price-input"
                            type="number"
                            min="0"
                            placeholder="Maximum price"
                            value={maxPrice}
                            onChange={(e) => {
                                setMaxPrice(e.target.value);
                                setPage(1);
                            }}
                        />

                    </div>

                    <button
                        className="reset-btn"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>

                </aside>

                <section className="products-results">

                    <div className="results-heading">

                        <p>
                            Showing {products.length} of{" "}
                            {pagination.totalProducts} products
                        </p>

                    </div>

                    {loading && (
                        <p className="status-message">
                            Loading products...
                        </p>
                    )}

                    {error && (
                        <p className="status-message">
                            {error}
                        </p>
                    )}

                    {!loading && !error && products.length === 0 && (
                        <p className="status-message">
                            No products found. Try changing your filters.
                        </p>
                    )}

                    {!loading && !error && products.length > 0 && (

                        <>
                            <div className="product-grid">
                                {products.map((product) => (
                                    <ProductCard
                                        key={product._id}
                                        product={product}
                                    />
                                ))}
                            </div>

                            <div className="pagination">

                                <button
                                    disabled={page <= 1}
                                    onClick={() => setPage(page - 1)}
                                >
                                    Previous
                                </button>

                                <span>
                                    Page {page} of {pagination.totalPages}
                                </span>

                                <button
                                    disabled={page >= pagination.totalPages}
                                    onClick={() => setPage(page + 1)}
                                >
                                    Next
                                </button>

                            </div>
                        </>

                    )}

                </section>

            </div>

        </main>
    );
}

export default Products;