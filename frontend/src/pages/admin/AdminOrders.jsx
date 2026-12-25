
import { useEffect, useState } from "react";
import { Package, RefreshCw } from "lucide-react";

import api from "../../services/api";

const ORDER_STATUSES = [
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
];

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [selectedStatuses, setSelectedStatuses] = useState({});
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all orders
    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/orders");

            const fetchedOrders = response.data.orders || [];

            setOrders(fetchedOrders);

            const initialStatuses = {};

            fetchedOrders.forEach((order) => {
                initialStatuses[order._id] = order.orderStatus;
            });

            setSelectedStatuses(initialStatuses);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Change selected status
    const handleStatusChange = (orderId, status) => {
        setSelectedStatuses((previous) => ({
            ...previous,
            [orderId]: status,
        }));
    };

    // Update order status
    const handleUpdateStatus = async (orderId) => {
        const newStatus = selectedStatuses[orderId];

        try {
            setUpdatingId(orderId);
            setError("");
            setSuccess("");

            const response = await api.patch(
                `/orders/${orderId}/status`,
                {
                    orderStatus: newStatus,
                }
            );

            const updatedOrder = response.data.order;

            setOrders((previous) =>
                previous.map((order) =>
                    order._id === orderId
                        ? {
                            ...order,
                            orderStatus: updatedOrder.orderStatus,
                        }
                        : order
                )
            );

            setSuccess("Order status updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update order status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatPrice = (price) => {
        return Number(price || 0).toLocaleString("en-IN");
    };

    if (loading) {
        return (
            <div className="admin-orders-loading">
                Loading orders...
            </div>
        );
    }

    return (
        <section className="admin-orders-page">

            <div className="admin-orders-header">
                <div>
                    <h1>Orders Management</h1>
                    <p>View and manage customer orders.</p>
                </div>

                <button
                    className="refresh-orders-btn"
                    onClick={fetchOrders}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="orders-stats">
                <div className="orders-stat-card">
                    <Package size={23} />
                    <div>
                        <span>Total Orders</span>
                        <h2>{orders.length}</h2>
                    </div>
                </div>
            </div>

            {error && (
                <p className="admin-orders-error">{error}</p>
            )}

            {success && (
                <p className="admin-orders-success">{success}</p>
            )}

            {orders.length === 0 ? (
                <div className="admin-orders-empty">
                    <Package size={45} />
                    <h3>No Orders Found</h3>
                    <p>Customer orders will appear here.</p>
                </div>
            ) : (
                <div className="admin-orders-list">

                    {orders.map((order) => (
                        <article
                            className="admin-order-card"
                            key={order._id}
                        >

                            <div className="admin-order-top">

                                <div>
                                    <span className="admin-order-label">
                                        Order ID
                                    </span>
                                    <strong>{order._id}</strong>
                                </div>

                                <div>
                                    <span className="admin-order-label">
                                        Order Date
                                    </span>
                                    <strong>
                                        {formatDate(order.createdAt)}
                                    </strong>
                                </div>

                                <div>
                                    <span className="admin-order-label">
                                        Customer
                                    </span>
                                    <strong>
                                        {order.user?.name || "Customer"}
                                    </strong>
                                    <small>
                                        {order.user?.email || ""}
                                    </small>
                                </div>

                                <div>
                                    <span className="admin-order-label">
                                        Total Amount
                                    </span>
                                    <strong>
                                        ₹{formatPrice(order.total)}
                                    </strong>
                                </div>

                            </div>

                            <div className="admin-order-products">

                                {order.items?.map((item, index) => (
                                    <div
                                        className="admin-order-product"
                                        key={item.product || index}
                                    >
                                        {item.image && (
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                            />
                                        )}

                                        <div>
                                            <strong>{item.name}</strong>
                                            <span>
                                                Quantity: {item.quantity}
                                            </span>
                                            <span>
                                                ₹{formatPrice(item.price)} each
                                            </span>
                                        </div>
                                    </div>
                                ))}

                            </div>

                            <details className="admin-order-details">
                                <summary>View Shipping Address</summary>

                                <div className="admin-shipping-info">
                                    <p>
                                        <strong>Name:</strong>{" "}
                                        {order.shippingAddress?.fullName}
                                    </p>
                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {order.shippingAddress?.phone}
                                    </p>
                                    <p>
                                        <strong>Address:</strong>{" "}
                                        {order.shippingAddress?.address}
                                    </p>
                                    <p>
                                        <strong>City:</strong>{" "}
                                        {order.shippingAddress?.city}
                                    </p>
                                    <p>
                                        <strong>State:</strong>{" "}
                                        {order.shippingAddress?.state}
                                    </p>
                                    <p>
                                        <strong>PIN:</strong>{" "}
                                        {order.shippingAddress?.postalCode}
                                    </p>
                                </div>
                            </details>

                            <div className="admin-order-bottom">

                                <div className="admin-payment-info">
                                    <span>
                                        Payment: {order.paymentMethod}
                                    </span>
                                    <span>
                                        Payment Status: {order.paymentStatus}
                                    </span>
                                    <span>
                                        Order Status: {order.orderStatus}
                                    </span>
                                </div>

                                <div className="admin-status-control">

                                    <select
                                        value={
                                            selectedStatuses[order._id] ||
                                            order.orderStatus
                                        }
                                        onChange={(e) =>
                                            handleStatusChange(
                                                order._id,
                                                e.target.value
                                            )
                                        }
                                        disabled={
                                            order.orderStatus === "DELIVERED" ||
                                            order.orderStatus === "CANCELLED" ||
                                            updatingId === order._id
                                        }
                                    >
                                        {ORDER_STATUSES.map((status) => (
                                            <option
                                                key={status}
                                                value={status}
                                            >
                                                {status}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        onClick={() =>
                                            handleUpdateStatus(order._id)
                                        }
                                        disabled={
                                            updatingId === order._id ||
                                            order.orderStatus === "DELIVERED" ||
                                            order.orderStatus === "CANCELLED" ||
                                            selectedStatuses[order._id] ===
                                                order.orderStatus
                                        }
                                    >
                                        {updatingId === order._id
                                            ? "Updating..."
                                            : "Update Status"}
                                    </button>

                                </div>

                            </div>

                        </article>
                    ))}

                </div>
            )}

        </section>
    );
}

export default AdminOrders;
