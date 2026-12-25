
const mongoose = require("mongoose");

const Order = require("../models/order.model");
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

// Create customer order
const createOrder = async (userId, shippingAddress) => {
    const session = await mongoose.startSession();

    let createdOrder;

    try {
        await session.withTransaction(async () => {
            // 1. Get customer's cart
            const cart = await Cart.findOne({ user: userId }).session(session);

            if (!cart || cart.items.length === 0) {
                throw new Error("Your cart is empty");
            }

            // 2. Validate shipping address
            const requiredFields = [
                "fullName",
                "phone",
                "address",
                "city",
                "state",
                "postalCode",
            ];

            for (const field of requiredFields) {
                if (
                    !shippingAddress ||
                    !shippingAddress[field] ||
                    !String(shippingAddress[field]).trim()
                ) {
                    throw new Error(`${field} is required`);
                }
            }

            // 3. Validate products and calculate subtotal
            const orderItems = [];
            let subtotal = 0;

            for (const cartItem of cart.items) {
                const product = await Product.findOne({
                    _id: cartItem.product,
                    isActive: true,
                }).session(session);

                if (!product) {
                    throw new Error("A product in your cart is unavailable");
                }

                if (product.stock < cartItem.quantity) {
                    throw new Error(
                        `Insufficient stock for ${product.name}`
                    );
                }

                const price = Number(product.price);

                if (!Number.isFinite(price) || price < 0) {
                    throw new Error(
                        `Invalid price for ${product.name}`
                    );
                }

                orderItems.push({
                    product: product._id,
                    name: product.name,
                    image: product.image || "",
                    price,
                    quantity: cartItem.quantity,
                });

                subtotal += price * cartItem.quantity;
            }

            // 4. Reduce stock atomically
            for (const item of orderItems) {
                const updatedProduct = await Product.findOneAndUpdate(
                    {
                        _id: item.product,
                        isActive: true,
                        stock: { $gte: item.quantity },
                    },
                    {
                        $inc: { stock: -item.quantity },
                    },
                    {
                        new: true,
                        session,
                    }
                );

                if (!updatedProduct) {
                    throw new Error(
                        `Stock is no longer available for ${item.name}. Please try again.`
                    );
                }
            }

            // 5. Calculate final amount
            const shippingFee = 0;
            const total = subtotal + shippingFee;

            // 6. Create order
            const orders = await Order.create(
                [
                    {
                        user: userId,
                        items: orderItems,
                        shippingAddress,
                        subtotal,
                        shippingFee,
                        total,
                        paymentMethod: "COD",
                        paymentStatus: "PENDING",
                        orderStatus: "CONFIRMED",
                    },
                ],
                { session }
            );

            createdOrder = orders[0];

            // 7. Clear cart only after order creation
            cart.items = [];
            await cart.save({ session });
        });

        return createdOrder;
    } finally {
        await session.endSession();
    }
};

// Get logged-in customer's orders
const getMyOrders = async (userId) => {
    return Order.find({ user: userId })
        .sort({ createdAt: -1 });
};

// Get one order belonging to a customer
const getOrderById = async (orderId, userId) => {
    if (!mongoose.isValidObjectId(orderId)) {
        throw new Error("Invalid order ID");
    }

    const order = await Order.findOne({
        _id: orderId,
        user: userId,
    });

    if (!order) {
        throw new Error("Order not found");
    }

    return order;
};

// Admin: get all orders
const getAllOrders = async () => {
    return Order.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });
};

// Admin: update order status
const updateOrderStatus = async (orderId, orderStatus) => {
    const allowedStatuses = [
        "CONFIRMED",
        "PROCESSING",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED",
    ];

    if (!mongoose.isValidObjectId(orderId)) {
        throw new Error("Invalid order ID");
    }

    if (!allowedStatuses.includes(orderStatus)) {
        throw new Error("Invalid order status");
    }

    const order = await Order.findById(orderId);

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.orderStatus === "CANCELLED") {
        throw new Error("This order has already been cancelled");
    }

    if (order.orderStatus === "DELIVERED") {
        throw new Error("Delivered orders cannot be changed");
    }

    order.orderStatus = orderStatus;

    await order.save();

    return order;
};

module.exports = {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
};
