const productService = require("../services/product.service");

const getProducts = async (req, res, next) => {

    try {

        const page = Math.max(1, parseInt(req.query.page, 10) || 1);

        const limit = Math.min(
            50,
            Math.max(1, parseInt(req.query.limit, 10) || 8)
        );

        const minPrice = req.query.minPrice !== undefined
            ? Number(req.query.minPrice)
            : undefined;

        const maxPrice = req.query.maxPrice !== undefined
            ? Number(req.query.maxPrice)
            : undefined;

        if (
            (minPrice !== undefined && (!Number.isFinite(minPrice) || minPrice < 0)) ||
            (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0)) ||
            (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid price range"
            });
        }

        const filters = {
            page,
            limit,
            category: req.query.category,
            search: req.query.search?.trim(),
            minPrice,
            maxPrice,
            sort: req.query.sort
        };

        const result = await productService.getAllProducts(filters);

        res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};


// Get categories
const getCategories = async (req, res, next) => {

    try {

        const categories = await productService.getCategories();

        res.status(200).json({
            success: true,
            data: categories
        });

    } catch (error) {
        next(error);
    }
};

const getProductById = async (req, res, next) => {
    try {

        const product = await productService.getProductById(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        next(error);
    }
};

const createProduct = async (req, res, next) => {
    try {

        const product = await productService.createProduct(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        next(error);
    }
};

const updateProduct = async (req, res, next) => {
    try {

        const product = await productService.updateProduct(
            req.params.id,
            req.body
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });

    } catch (error) {
        next(error);
    }
};

const deleteProduct = async (req, res, next) => {
    try {

        const product = await productService.deleteProduct(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getCategories,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};