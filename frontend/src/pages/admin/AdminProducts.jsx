
import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
    getProducts,
    deleteProduct
} from "../../services/productService";

function AdminProducts() {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    // Fetch all products
    const fetchProducts = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await getProducts({
                page: 1,
                limit: 100
            });

            setProducts(response.products || []);

        } catch (err) {

            console.error("Fetch products error:", err);

            setError("Unable to load products. Please try again.");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Navigate to Add Product page
    const handleAddProduct = () => {
        navigate("/admin/products/add");
    };

    // Navigate to Edit Product page (we will implement this next)
    const handleEditProduct = (id) => {
        navigate(`/admin/products/edit/${id}`);
    };

    // Delete product
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            setDeletingId(id);

            await deleteProduct(id);

            setProducts(prev =>
                prev.filter(product => product._id !== id)
            );

        } catch (err) {

            console.error("Delete product error:", err);

            alert(
                err.response?.data?.message ||
                "Unable to delete product. Please try again."
            );

        } finally {
            setDeletingId(null);
        }
    };

    // Search products
    const filteredProducts = products.filter(product =>
        product.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="admin-products-page">

            {/* Page Heading */}

            <div className="admin-products-heading">

                <div>
                    <h1>Products Management</h1>

                    <p>
                        Manage your store products and inventory.
                    </p>
                </div>

                <button
                    className="add-product-btn"
                    onClick={handleAddProduct}
                >
                    <Plus size={18} />
                    Add Product
                </button>

            </div>


            {/* Products Table */}

            <div className="product-management-card">

                <div className="product-management-toolbar">

                    <h2>
                        All Products ({products.length})
                    </h2>

                    <div className="admin-search">

                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                    </div>

                </div>


                {/* Loading */}

                {loading && (
                    <p>Loading products...</p>
                )}


                {/* Error */}

                {!loading && error && (
                    <p className="form-api-error">
                        {error}
                    </p>
                )}


                {/* Empty State */}

                {!loading && !error && filteredProducts.length === 0 && (

                    <div className="empty-products">
                        <PackagePlaceholder />

                        <h3>No products found</h3>

                        <p>
                            {search
                                ? "Try searching with another product name."
                                : "Start by adding your first product."}
                        </p>

                    </div>

                )}


                {/* Products Table */}

                {!loading && !error && filteredProducts.length > 0 && (

                    <div className="admin-table-wrapper">

                        <table className="admin-table">

                            <thead>

                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>


                            <tbody>

                                {filteredProducts.map(product => (

                                    <tr key={product._id}>

                                        <td>
                                            <div className="admin-product-name">

                                                {product.image && (
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        onError={e => {
                                                            e.currentTarget.style.display = "none";
                                                        }}
                                                    />
                                                )}

                                                <span>
                                                    {product.name}
                                                </span>

                                            </div>
                                        </td>

                                        <td>
                                            {product.category}
                                        </td>

                                        <td>
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            {product.stock}
                                        </td>

                                        <td>

                                            <span className={
                                                product.isActive === false
                                                    ? "status inactive"
                                                    : "status active"
                                            }>

                                                {product.isActive === false
                                                    ? "Inactive"
                                                    : "Active"}

                                            </span>

                                        </td>

                                        <td>

                                            <div className="product-actions">

                                                {/* Edit Button */}

                                                <button
                                                    className="edit-btn"
                                                    title="Edit product"
                                                    onClick={() =>
                                                        handleEditProduct(product._id)
                                                    }
                                                >
                                                    <Pencil size={17} />
                                                </button>


                                                {/* Delete Button */}

                                                <button
                                                    className="delete-btn"
                                                    title="Delete product"
                                                    disabled={deletingId === product._id}
                                                    onClick={() =>
                                                        handleDelete(product._id)
                                                    }
                                                >

                                                    {deletingId === product._id
                                                        ? "..."
                                                        : <Trash2 size={17} />
                                                    }

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );

}

// Empty state icon
function PackagePlaceholder() {
    return (
        <div className="empty-products-icon">
            <PackageIcon />
        </div>
    );
}

function PackageIcon() {
    return <span>📦</span>;
}

export default AdminProducts;
