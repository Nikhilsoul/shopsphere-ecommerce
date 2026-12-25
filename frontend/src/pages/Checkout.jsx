
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import api from "../services/api";

function Checkout() {
    const navigate = useNavigate();

    const { cart, loading, cartCount, subtotal, clearCart } = useCart();

    const [placingOrder, setPlacingOrder] = useState(false);
    const [error, setError] = useState("");

    const [shippingAddress, setShippingAddress] = useState({
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setShippingAddress((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        try {
            setPlacingOrder(true);
            setError("");

            const response = await api.post("/api/orders", {
                shippingAddress,
            });

            const order = response.data.order;

            // Backend already clears the cart.
            // Refresh the frontend cart context as well.
            try {
                await clearCart();
            } catch (cartError) {
                console.error("Cart refresh failed:", cartError);
            }

            navigate(`/order-confirmation/${order._id}`, {
                state: { order },
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) {
        return <div className="checkout-loading">Loading checkout...</div>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="checkout-empty">
                <h2>Your cart is empty</h2>
                <Link to="/products">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <section className="checkout-page">
            <div className="checkout-header">
                <h1>Checkout</h1>
                <p>Complete your delivery information.</p>
            </div>

            {error && (
                <p className="checkout-error">{error}</p>
            )}

            <form onSubmit={handlePlaceOrder}>
                <div className="checkout-layout">

                    {/* Shipping Address */}
                    <div className="checkout-form-section">
                        <h2>Shipping Address</h2>

                        <div className="checkout-form-grid">

                            <div className="checkout-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={shippingAddress.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={shippingAddress.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    pattern="[0-9]{10}"
                                    maxLength="10"
                                    required
                                />
                            </div>

                            <div className="checkout-field full-width">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    value={shippingAddress.address}
                                    onChange={handleChange}
                                    placeholder="House number, street, area"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={shippingAddress.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>State</label>
                                <input
                                    type="text"
                                    name="state"
                                    value={shippingAddress.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>PIN Code</label>
                                <input
                                    type="text"
                                    name="postalCode"
                                    value={shippingAddress.postalCode}
                                    onChange={handleChange}
                                    placeholder="6-digit PIN code"
                                    pattern="[0-9]{6}"
                                    maxLength="6"
                                    required
                                />
                            </div>

                            <div className="checkout-field">
                                <label>Country</label>
                                <input
                                    type="text"
                                    name="country"
                                    value={shippingAddress.country}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="checkout-summary">
                        <h2>Order Summary</h2>

                        {cart.items.map((item) => {
                            const product = item.product;

                            if (!product) return null;

                            return (
                                <div
                                    className="checkout-product"
                                    key={product._id}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                    />

                                    <div>
                                        <h4>{product.name}</h4>
                                        <p>Quantity: {item.quantity}</p>
                                        <strong>
                                            ₹{(
                                                product.price * item.quantity
                                            ).toLocaleString("en-IN")}
                                        </strong>
                                    </div>
                                </div>
                            );
                        })}

                        <div className="checkout-summary-row">
                            <span>Items ({cartCount})</span>
                            <span>
                                ₹{subtotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="checkout-summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>

                        <div className="checkout-summary-total">
                            <span>Total</span>
                            <strong>
                                ₹{subtotal.toLocaleString("en-IN")}
                            </strong>
                        </div>

                        <div className="payment-method">
                            <h3>Payment Method</h3>
                            <p>Cash on Delivery (COD)</p>
                            <small>Pay when your order is delivered.</small>
                        </div>

                        <button
                            type="submit"
                            className="place-order-btn"
                            disabled={placingOrder}
                        >
                            {placingOrder
                                ? "Placing Order..."
                                : "Place Order"}
                        </button>

                        <Link to="/cart" className="back-to-cart">
                            ← Back to Cart
                        </Link>
                    </div>

                </div>
            </form>
        </section>
    );
}

export default Checkout;
