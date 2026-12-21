const Product = require("../models/product.model");

// Get products with search, filter, sort and pagination
const getAllProducts = async ({
    page = 1,
    limit = 8,
    category,
    search,
    minPrice,
    maxPrice,
    sort = "newest"
}) => {

    const query = {
        isActive: true
    };

    // Category filter
    if (category) {
        query.category = category;
    }

    // Search filter
    if (search) {
        query.$text = {
            $search: search
        };
    }

    // Price filter
    if (minPrice !== undefined || maxPrice !== undefined) {

        query.price = {};

        if (minPrice !== undefined) {
            query.price.$gte = minPrice;
        }

        if (maxPrice !== undefined) {
            query.price.$lte = maxPrice;
        }
    }

    // Allowed sorting options
    const sortOptions = {
        newest: { createdAt: -1 },
        price_asc: { price: 1 },
        price_desc: { price: -1 },
        rating_desc: { rating: -1 }
    };

    const sortBy = sortOptions[sort] || sortOptions.newest;

    // Pagination
    const skip = (page - 1) * limit;

    const [products, totalProducts] = await Promise.all([
        Product.find(query)
            .sort(sortBy)
            .skip(skip)
            .limit(limit),

        Product.countDocuments(query)
    ]);

    return {
        products,
        totalProducts,
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        limit
    };
};


// Get categories
const getCategories = async () => {

    return await Product.distinct("category", {
        isActive: true
    });
};


// Get single product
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

    return await Product.findOneAndUpdate(
        {
            _id: productId,
            isActive: true
        },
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
    getCategories,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};