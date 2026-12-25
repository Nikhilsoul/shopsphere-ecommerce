
const express = require("express");
const router = express.Router();
console.log("Order routes loaded successfully");

const orderController = require("../controllers/order.controller");

const { protect, authorizeRoles } = require("../middleware/auth.middleware");

// Customer routes
router.post("/", protect, orderController.createOrder);

router.get("/my-orders", protect, orderController.getMyOrders);

router.get("/:id", protect, orderController.getOrderById);

// Admin routes
router.get(
    "/",
    protect,
    authorizeRoles("admin"),
    orderController.getAllOrders
);

router.patch(
    "/:id/status",
    protect,
    authorizeRoles("admin"),
    orderController.updateOrderStatus
);

module.exports = router;
