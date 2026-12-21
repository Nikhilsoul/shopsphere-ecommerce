const express = require("express");

const {
    getProducts,
    getCategories,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

const router = express.Router();

// Get products
router.get("/", getProducts);

// Get all categories
router.get("/categories", getCategories);

// Get individual product
router.get("/:id", getProductById);

// Create product
router.post("/", createProduct);

// Update product
router.put("/:id", updateProduct);

// Delete product
router.delete("/:id", deleteProduct);

module.exports = router;