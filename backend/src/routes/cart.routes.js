
const express = require("express");

const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cart.controller");

const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// All cart routes require authentication
router.use(protect);

// Get customer cart
router.get("/", getCart);

// Add product to cart
router.post("/add", addToCart);

// Update product quantity
router.put("/update/:productId", updateCartItem);

// Remove product from cart
router.delete("/remove/:productId", removeFromCart);

// Clear entire cart
router.delete("/clear", clearCart);

module.exports = router;
