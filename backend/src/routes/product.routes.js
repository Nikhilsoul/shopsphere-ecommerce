
const express = require("express");

const {
    getProducts,
    getCategories,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

const {
    protect,
    authorizeRoles
} = require("../middleware/auth.middleware");

const router = express.Router();

// Public routes - Customers and Admins
router.get("/", getProducts);
router.get("/categories", getCategories);
router.get("/:id", getProductById);

// Protected routes - Admin only
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    createProduct
);

router.put(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateProduct
);

router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteProduct
);

module.exports = router;
