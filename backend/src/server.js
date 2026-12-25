const express = require("express");
const cors = require("cors");
require("dotenv").config();


const connectDB = require("./config/database");
const productRoutes = require("./routes/product.routes");
const authRoutes = require("./routes/auth.routes");

const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Order routes
app.use("/api/orders", orderRoutes);

// Root route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to ShopSphere API",
        status: "Server is running"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ShopSphere API is healthy"
    });
});

//Auth Routes
app.use("/api/auth", authRoutes);

// Product routes
app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid resource ID"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

// Start server after DB connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`ShopSphere server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();