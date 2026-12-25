
const orderService = require("../services/order.service");

// Create new order
const createOrder = async (req, res) => {
    try {
        const order = await orderService.createOrder(
            req.user._id,
            req.body.shippingAddress
        );

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// Get logged-in customer's orders
const getMyOrders = async (req, res) => {
    try {
        const orders = await orderService.getMyOrders(req.user._id);

        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get a single customer order
const getOrderById = async (req, res) => {
    try {
        const order = await orderService.getOrderById(
            req.params.id,
            req.user._id
        );

        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

// Admin: get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await orderService.getAllOrders();

        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Admin: update order status
const updateOrderStatus = async (req, res) => {
    try {
        const order = await orderService.updateOrderStatus(
            req.params.id,
            req.body.orderStatus
        );

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            order,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
};
