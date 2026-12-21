
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import { createProduct } from "../../services/productService";

const initialForm = {
    name: "",
    description: "",
    category: "",
    price: "",
    image: "",
    stock: "",
    rating: "0",
    badge: "",
    isActive: true
};

function AddProduct() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));
    };

    const validateForm = () => {

        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Product name is required.";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required.";
        }

        if (!formData.category.trim()) {
            newErrors.category = "Category is required.";
        }

        if (formData.price === "" || Number(formData.price) <= 0) {
            newErrors.price = "Enter a valid price greater than zero.";
        }

        if (!formData.image.trim()) {
            newErrors.image = "Product image URL is required.";
        } else {
            try {
                const url = new URL(formData.image);
                if (!["http:", "https:"].includes(url.protocol)) {
                    newErrors.image = "Image must use HTTP or HTTPS.";
                }
            } catch {
                newErrors.image = "Enter a valid image URL.";
            }
        }

        if (
            formData.stock === "" ||
            !Number.isInteger(Number(formData.stock)) ||
            Number(formData.stock) < 0
        ) {
            newErrors.stock = "Stock must be a non-negative whole number.";
        }

        if (
            formData.rating === "" ||
            !Number.isFinite(Number(formData.rating)) ||
            Number(formData.rating) < 0 ||
            Number(formData.rating) > 5
        ) {
            newErrors.rating = "Rating must be between 0 and 5.";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setLoading(true);
            setApiError("");

            const productData = {
                ...formData,
                name: formData.name.trim(),
                description: formData.description.trim(),
                category: formData.category.trim(),
                price: Number(formData.price),
                stock: Number(formData.stock),
                rating: Number(formData.rating),
                badge: formData.badge.trim()
            };

            await createProduct(productData);

            alert("Product added successfully!");

            navigate("/admin/products");

        } catch (error) {
            console.error("Create product error:", error);

            setApiError(
                error.response?.data?.message ||
                "Unable to add product. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product-page">

            <div className="add-product-heading">

                <div>
                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => navigate("/admin/products")}
                    >
                        <ArrowLeft size={18} />
                        Back to Products
                    </button>

                    <h1>Add New Product</h1>
                    <p>Enter the product details below.</p>
                </div>

            </div>

            <form
                className="add-product-form"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="form-section">

                    <h2>Basic Information</h2>

                    <div className="form-group">
                        <label>Product Name *</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter product name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                        {errors.name && <small>{errors.name}</small>}
                    </div>

                    <div className="form-group">
                        <label>Description *</label>

                        <textarea
                            name="description"
                            rows="5"
                            placeholder="Enter product description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                        {errors.description && (
                            <small>{errors.description}</small>
                        )}
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label>Category *</label>

                            <input
                                type="text"
                                name="category"
                                placeholder="Example: Electronics"
                                value={formData.category}
                                onChange={handleChange}
                            />

                            {errors.category && (
                                <small>{errors.category}</small>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Badge</label>

                            <input
                                type="text"
                                name="badge"
                                placeholder="Example: Best Seller"
                                value={formData.badge}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                </div>

                <div className="form-section">

                    <h2>Pricing & Inventory</h2>

                    <div className="form-row">

                        <div className="form-group">
                            <label>Price (₹) *</label>

                            <input
                                type="number"
                                name="price"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter price"
                                value={formData.price}
                                onChange={handleChange}
                            />

                            {errors.price && <small>{errors.price}</small>}
                        </div>

                        <div className="form-group">
                            <label>Stock Quantity *</label>

                            <input
                                type="number"
                                name="stock"
                                min="0"
                                step="1"
                                placeholder="Enter stock"
                                value={formData.stock}
                                onChange={handleChange}
                            />

                            {errors.stock && <small>{errors.stock}</small>}
                        </div>

                    </div>

                    <div className="form-group">
                        <label>Rating (0–5)</label>

                        <input
                            type="number"
                            name="rating"
                            min="0"
                            max="5"
                            step="0.1"
                            value={formData.rating}
                            onChange={handleChange}
                        />

                        {errors.rating && <small>{errors.rating}</small>}
                    </div>

                </div>

                <div className="form-section">

                    <h2>Product Image</h2>

                    <div className="form-group">
                        <label>Image URL *</label>

                        <input
                            type="url"
                            name="image"
                            placeholder="https://example.com/product.jpg"
                            value={formData.image}
                            onChange={handleChange}
                        />

                        {errors.image && <small>{errors.image}</small>}

                        {formData.image && !errors.image && (
                            <img
                                src={formData.image}
                                alt="Product preview"
                                className="product-image-preview"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                                onLoad={(e) => {
                                    e.currentTarget.style.display = "block";
                                }}
                            />
                        )}
                    </div>

                </div>

                <div className="form-section">

                    <label className="active-checkbox">
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                        />
                        Make this product active
                    </label>

                </div>

                {apiError && (
                    <p className="form-api-error">{apiError}</p>
                )}

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate("/admin/products")}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="save-product-btn"
                        disabled={loading}
                    >
                        <Save size={18} />
                        {loading ? "Saving..." : "Save Product"}
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddProduct;
