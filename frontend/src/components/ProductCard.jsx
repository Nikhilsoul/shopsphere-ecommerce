
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function ProductCard({ product }) {
    const { addItem } = useCart();
    const { user } = useAuth();

    const [adding, setAdding] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleAddToCart = async () => {
        if (!user) {
            setError("Please login to add products to cart.");
            return;
        }

        try {
            setAdding(true);
            setMessage("");
            setError("");

            await addItem(product._id, 1);

            setMessage("Added to cart!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add product to cart."
            );
        } finally {
            setAdding(false);
        }
    };

    return (
        <div className="product-card">

            <div className="product-image">
                <img src={product.image} alt={product.name} />

                {product.badge && (
                    <span className="product-badge">
                        {product.badge}
                    </span>
                )}
            </div>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <Link to={`/products/${product._id}`}>
                    <h3>{product.name}</h3>
                </Link>

                <div className="product-rating">
                    <Star size={15} fill="currentColor" />
                    <span>{product.rating}</span>
                </div>

                <div className="product-bottom">
                    <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <button
                        className="add-cart-btn"
                        aria-label="Add to cart"
                        onClick={handleAddToCart}
                        disabled={adding || product.stock < 1 || !product.isActive}
                    >
                        <ShoppingBag size={18} />
                        {adding ? "Adding..." : ""}
                    </button>
                </div>

                {message && (
                    <p className="cart-success">{message}</p>
                )}

                {error && (
                    <p className="cart-error">{error}</p>
                )}

                {product.stock < 1 && (
                    <p className="cart-error">Out of stock</p>
                )}

            </div>
        </div>
    );
}

export default ProductCard;
