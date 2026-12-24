
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, ArrowLeft, Plus, Minus, ShoppingBag } from "lucide-react";

import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { addItem } = useCart();
    const { user } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [cartMessage, setCartMessage] = useState("");
    const [cartError, setCartError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setQuantity(1);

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

    const handleAddToCart = async () => {
        if (!user) {
            navigate("/login");
            return;
        }

        try {
            setAdding(true);
            setCartMessage("");
            setCartError("");

            await addItem(product._id, quantity);

            setCartMessage("Product added to your cart!");
        } catch (error) {
            setCartError(
                error.response?.data?.message ||
                "Unable to add product to cart."
            );
        } finally {
            setAdding(false);
        }
    };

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

    const available = product.isActive && product.stock > 0;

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
                        {available
                            ? `${product.stock} units available`
                            : "Currently unavailable"}
                    </p>

                    {available && (
                        <div className="details-quantity">
                            <span>Quantity:</span>

                            <div className="quantity-control">
                                <button
                                    onClick={() =>
                                        setQuantity((prev) =>
                                            Math.max(1, prev - 1)
                                        )
                                    }
                                    disabled={quantity <= 1 || adding}
                                    aria-label="Decrease quantity"
                                >
                                    <Minus size={16} />
                                </button>

                                <span>{quantity}</span>

                                <button
                                    onClick={() =>
                                        setQuantity((prev) =>
                                            Math.min(product.stock, prev + 1)
                                        )
                                    }
                                    disabled={
                                        quantity >= product.stock || adding
                                    }
                                    aria-label="Increase quantity"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        className="primary-btn"
                        onClick={handleAddToCart}
                        disabled={!available || adding}
                    >
                        <ShoppingBag size={18} />
                        {adding ? "Adding..." : "Add to Cart"}
                    </button>

                    {cartMessage && (
                        <p className="cart-success">
                            {cartMessage}
                        </p>
                    )}

                    {cartError && (
                        <p className="cart-error">
                            {cartError}
                        </p>
                    )}

                </div>

            </div>

        </main>
    );
}

export default ProductDetails;
