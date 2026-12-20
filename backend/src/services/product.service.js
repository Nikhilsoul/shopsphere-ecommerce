const Product = require("../models/product.model");

// Get all products
const getAllProducts = async (filters = {}) => {

    const query = {
        isActive: true
    };

    if (filters.category) {
        query.category = filters.category;
    }

    if (filters.search) {
        query.$text = {
            $search: filters.search
        };
    }

    return await Product.find(query).sort({
        createdAt: -1
    });
};

// Get product by ID
const getProductById = async (productId) => {

    return await Product.findOne({
        _id: productId,
        isActive: true
    });
};

// Create product
const createProduct = async (productData) => {

    return await Product.create(productData);
};

// Update product
const updateProduct = async (productId, updateData) => {

    return await Product.findOneAndUpdate(
        {
            _id: productId,
            isActive: true
        },
        updateData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete product
const deleteProduct = async (productId) => {

    return await Product.findByIdAndUpdate(
        productId,
        {
            isActive: false
        },
        {
            new: true
        }
    );
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};