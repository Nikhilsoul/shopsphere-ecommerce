import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ArrowLeft } from "lucide-react";

import { getProductById } from "../services/productService";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);

                const response = await getProductById(id);

                setProduct(response.data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to load product."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProduct();

    }, [id]);

    if (loading) {
        return <div className="status-message">Loading product...</div>;
    }

    if (error || !product) {
        return (
            <div className="status-message">
                {error || "Product not found"}
            </div>
        );
    }

    return (

        <main className="product-details-page">

            <Link to="/products" className="back-link">
                <ArrowLeft size={18} />
                Back to Products
            </Link>

            <div className="product-details">

                <div className="details-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="details-content">

                    <span className="section-tag">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <div className="details-rating">
                        <Star size={18} fill="currentColor" />
                        {product.rating} / 5
                    </div>

                    <h2>
                        ₹{product.price.toLocaleString("en-IN")}
                    </h2>

                    <p>{product.description}</p>

                    <p className="stock-status">
                        {product.stock > 0
                            ? `${product.stock} units available`
                            : "Out of stock"}
                    </p>

                    <button
                        className="primary-btn"
                        disabled={product.stock <= 0}
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </main>

    );
}

export default ProductDetails;