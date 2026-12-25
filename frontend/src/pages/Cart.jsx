
import { Link } from "react-router-dom";
import {
    Trash2,
    Minus,
    Plus,
    ShoppingBag,
} from "lucide-react";
import { useState } from "react";

import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cart,
        loading,
        cartCount,
        subtotal,
        updateItem,
        removeItem,
        clearCart,
    } = useCart();

    // States
    const [clearing, setClearing] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");

    // Clear entire cart
    const handleClearCart = async () => {
        try {
            setClearing(true);
            setError("");

            await clearCart();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to clear cart."
            );
        } finally {
            setClearing(false);
        }
    };

    // Update product quantity
    const handleQuantityChange = async (productId, quantity) => {
        try {
            setUpdatingId(productId);
            setError("");

            await updateItem(productId, quantity);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update cart."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Remove product
    const handleRemove = async (productId) => {
        try {
            setUpdatingId(productId);
            setError("");

            await removeItem(productId);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to remove product."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="cart-loading">
                Loading your cart...
            </div>
        );
    }

    // Empty cart
    if (!cart || cart.items.length === 0) {
        return (
            <div className="empty-cart">
                <ShoppingBag size={65} />

                <h2>Your Cart is Empty</h2>

                <p>
                    Looks like you haven't added anything
                    to your cart yet.
                </p>

                <Link
                    to="/products"
                    className="continue-shopping-btn"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <section className="cart-page">

            {/* Cart Header */}
            <div className="cart-header">
                <h1>Shopping Cart</h1>

                <p>
                    {cartCount} items in your cart
                </p>

                <button
                    className="clear-cart-btn"
                    onClick={handleClearCart}
                    disabled={clearing}
                >
                    {clearing ? "Clearing..." : "Clear Cart"}
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <p className="cart-error">
                    {error}
                </p>
            )}

            <div className="cart-layout">

                {/* Cart Products */}
                <div className="cart-items">

                    {cart.items.map((item) => {
                        const product = item.product;

                        if (!product) return null;

                        return (
                            <div
                                className="cart-item"
                                key={product._id}
                            >

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="cart-item-image"
                                />

                                <div className="cart-item-details">

                                    <p className="cart-item-category">
                                        {product.category}
                                    </p>

                                    <h3>{product.name}</h3>

                                    <strong>
                                        ₹{product.price.toLocaleString("en-IN")}
                                    </strong>

                                    {/* Quantity and Remove */}
                                    <div className="cart-item-actions">

                                        <div className="quantity-control">

                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        product._id,
                                                        item.quantity - 1
                                                    )
                                                }
                                                disabled={
                                                    item.quantity <= 1 ||
                                                    updatingId === product._id
                                                }
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span>
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleQuantityChange(
                                                        product._id,
                                                        item.quantity + 1
                                                    )
                                                }
                                                disabled={
                                                    updatingId === product._id ||
                                                    item.quantity >= product.stock
                                                }
                                                aria-label="Increase quantity"
                                            >
                                                <Plus size={15} />
                                            </button>

                                        </div>

                                        <button
                                            className="remove-cart-item"
                                            onClick={() =>
                                                handleRemove(product._id)
                                            }
                                            disabled={
                                                updatingId === product._id
                                            }
                                        >
                                            <Trash2 size={16} />
                                            Remove
                                        </button>

                                    </div>
                                </div>

                                {/* Item Total */}
                                <div className="cart-item-total">
                                    ₹{(
                                        product.price * item.quantity
                                    ).toLocaleString("en-IN")}
                                </div>

                            </div>
                        );
                    })}

                    <Link
                        to="/products"
                        className="continue-shopping-link"
                    >
                        ← Continue Shopping
                    </Link>

                </div>

                {/* Order Summary */}
                <div className="cart-summary">

                    <h2>Order Summary</h2>

                    <div className="summary-row">
                        <span>Items ({cartCount})</span>

                        <span>
                            ₹{subtotal.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">
                        <span>Total</span>

                        <strong>
                            ₹{subtotal.toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <Link to="/checkout" className="checkout-btn">
                        Proceed to Checkout
                    </Link>                                

                </div>

            </div>

        </section>
    );
}

export default Cart;
