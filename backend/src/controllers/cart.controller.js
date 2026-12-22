
const cartService = require("../services/cart.service");

// Get cart
const getCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.user._id);

    res.status(200).json({
      success: true,
      message: "Cart fetched successfully",
      data: cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add to cart
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const cart = await cartService.addToCart(
      req.user._id,
      productId,
      quantity === undefined ? 1 : Number(quantity)
    );

    res.status(200).json({
      success: true,
      message: "Product added to cart",
      data: cart,
    });
  } catch (error) {
    const statusCode =
      error.message === "Product not found" ? 404 :
      error.message === "Insufficient product stock" ? 400 :
      400;

    res.status(statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

// Update quantity
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await cartService.updateCartItem(
      req.user._id,
      req.params.productId,
      Number(quantity)
    );

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cart,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove product
const removeFromCart = async (req, res) => {
  try {
    const cart = await cartService.removeFromCart(
      req.user._id,
      req.params.productId
    );

    res.status(200).json({
      success: true,
      message: "Product removed from cart",
      data: cart,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const cart = await cartService.clearCart(req.user._id);

    res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
