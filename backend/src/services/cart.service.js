
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

// Get customer cart
const getCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate(
    "items.product"
  );

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [],
    });
  }

  return cart;
};

// Add product to cart
const addToCart = async (userId, productId, quantity = 1) => {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (!product.isActive) {
    throw new Error("Product is currently unavailable");
  }

  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [],
    });
  }

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId
  );

  const requestedQuantity =
    (existingItem ? existingItem.quantity : 0) + quantity;

  if (requestedQuantity > product.stock) {
    throw new Error("Insufficient product stock");
  }

  if (existingItem) {
    existingItem.quantity = requestedQuantity;
  } else {
    cart.items.push({
      product: productId,
      quantity,
    });
  }

  await cart.save();

  return Cart.findById(cart._id).populate("items.product");
};

// Update cart item quantity
const updateCartItem = async (userId, productId, quantity) => {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Quantity must be at least 1");
  }

  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  const item = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (!item) {
    throw new Error("Product not found in cart");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (!product.isActive) {
    throw new Error("Product is currently unavailable");
  }

  if (quantity > product.stock) {
    throw new Error("Insufficient product stock");
  }

  item.quantity = quantity;

  await cart.save();

  return Cart.findById(cart._id).populate("items.product");
};

// Remove product from cart
const removeFromCart = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();

  return Cart.findById(cart._id).populate("items.product");
};

// Clear cart
const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    return null;
  }

  cart.items = [];
  await cart.save();

  return cart;
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
