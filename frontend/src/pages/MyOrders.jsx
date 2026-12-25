
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";

import api from "../services/api";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders/my-orders");

                setOrders(response.data.orders || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load your orders at the moment. Please try again later."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="my-orders-loading">
                Loading your orders...
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-orders-error">
                {error}
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="my-orders-empty">
                <ShoppingBag size={60} />

                <h2>No Orders Yet</h2>

                <p>
                    You haven't placed any orders yet.
                </p>

                <Link to="/products">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <section className="my-orders-page">

            <div className="my-orders-header">
                <Package size={30} />
                <div>
                    <h1>My Orders</h1>
                    <p>Track and manage your purchases.</p>
                </div>
            </div>

            <div className="orders-list">

                {orders.map((order) => (
                    <div
                        className="order-card"
                        key={order._id}
                    >

                        <div className="order-card-header">

                            <div>
                                <span>Order ID</span>
                                <strong>{order._id}</strong>
                            </div>

                            <div>
                                <span>Order Date</span>
                                <strong>
                                    {formatDate(order.createdAt)}
                                </strong>
                            </div>

                            <div>
                                <span>Order Status</span>
                                <strong className={`order-status ${order.orderStatus.toLowerCase()}`}>
                                    {order.orderStatus}
                                </strong>
                            </div>

                        </div>

                        <div className="order-card-products">

                            {order.items.map((item, index) => (
                                <div
                                    className="order-list-item"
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

                        </div>

                        <div className="order-card-footer">

                            <div>
                                <span>Total Amount</span>
                                <strong>
                                    ₹{order.total.toLocaleString("en-IN")}
                                </strong>
                                <small>
                                    Payment: {order.paymentMethod} ({order.paymentStatus})
                                </small>
                            </div>

                            <Link
                                to={`/order-confirmation/${order._id}`}
                                className="view-order-btn"
                            >
                                View Details
                            </Link>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default MyOrders;
