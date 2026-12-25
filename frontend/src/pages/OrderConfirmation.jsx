
import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";

import api from "../services/api";

function OrderConfirmation() {
    const { id } = useParams();
    const location = useLocation();

    const [order, setOrder] = useState(
        location.state?.order || null
    );

    const [loading, setLoading] = useState(!location.state?.order);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);

                const response = await api.get(`/api/orders/${id}`);

                setOrder(response.data.order);
                setError("");
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load order details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="confirmation-loading">
                Loading order details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="confirmation-error">
                <h2>{error || "Order not found"}</h2>
                <Link to="/products">Continue Shopping</Link>
            </div>
        );
    }

    const address = order.shippingAddress;

    return (
        <section className="confirmation-page">

            <div className="confirmation-card">

                <CheckCircle
                    size={65}
                    color="#16a34a"
                />

                <h1>Order Placed Successfully!</h1>

                <p>
                    Thank you for shopping with ShopSphere.
                    Your order has been confirmed.
                </p>

                <div className="confirmation-order-id">
                    <span>Order ID</span>
                    <strong>{order._id}</strong>
                </div>

                <div className="confirmation-details">

                    <h2>Order Details</h2>

                    {order.items.map((item, index) => (
                        <div
                            className="confirmation-product"
                            key={item.product || index}
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div>
                                <h4>{item.name}</h4>
                                <p>Quantity: {item.quantity}</p>
                                <strong>
                                    ₹{(
                                        item.price * item.quantity
                                    ).toLocaleString("en-IN")}
                                </strong>
                            </div>
                        </div>
                    ))}

                    <div className="confirmation-total">
                        <span>Total Amount</span>
                        <strong>
                            ₹{order.total.toLocaleString("en-IN")}
                        </strong>
                    </div>

                    <div className="confirmation-payment">
                        <h3>Payment Information</h3>
                        <p>Payment Method: {order.paymentMethod}</p>
                        <p>Payment Status: {order.paymentStatus}</p>
                        <p>Order Status: {order.orderStatus}</p>
                    </div>

                    <div className="confirmation-address">
                        <h3>Delivery Address</h3>

                        <p>{address.fullName}</p>
                        <p>{address.phone}</p>
                        <p>{address.address}</p>
                        <p>
                            {address.city}, {address.state} - {address.postalCode}
                        </p>
                        <p>{address.country}</p>
                    </div>

                </div>

                <div className="confirmation-actions">
                    <Link
                        to="/products"
                        className="continue-shopping-btn"
                    >
                        Continue Shopping
                    </Link>

                    <Link
                        to="/my-orders"
                        className="view-orders-btn"
                    >
                        View My Orders
                    </Link>
                </div>

            </div>

        </section>
    );
}

export default OrderConfirmation;
