
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import {
    getProductById,
    updateProduct
} from "../../services/productService";

function EditProduct() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        price: "",
        image: "",
        stock: "",
        rating: "0",
        badge: "",
        isActive: true
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [apiError, setApiError] = useState("");

    // Fetch existing product
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);
                setApiError("");

                const response = await getProductById(id);
                console.log("API Response:", response);
                const product = response.data;
                if (!response.success || !product || !product._id) {
                    throw new Error("Product not found.");
                }

                setFormData({
                    name: product.name || "",
                    description: product.description || "",
                    category: product.category || "",
                    price: product.price ?? "",
                    image: product.image || "",
                    stock: product.stock ?? "",
                    rating: product.rating ?? 0,
                    badge: product.badge || "",
                    isActive: product.isActive !== false
                });

            } catch (error) {

                console.error("Fetch product error:", error);

                setApiError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load product details."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    // Handle form changes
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

    // Form validation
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

        if (
            formData.price === "" ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            newErrors.price = "Enter a valid price greater than zero.";
        }

        if (!formData.image.trim()) {
            newErrors.image = "Product image URL is required.";
        } else {
            try {
                const imageUrl = new URL(formData.image);

                if (!["http:", "https:"].includes(imageUrl.protocol)) {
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

    // Update product
    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {

            setSaving(true);
            setApiError("");

            const productData = {
                name: formData.name.trim(),
                description: formData.description.trim(),
                category: formData.category.trim(),
                price: Number(formData.price),
                image: formData.image.trim(),
                stock: Number(formData.stock),
                rating: Number(formData.rating),
                badge: formData.badge.trim(),
                isActive: formData.isActive
            };

            await updateProduct(id, productData);

            navigate("/admin/products", {
                state: {
                    message: "Product updated successfully."
                }
            });

        } catch (error) {

            console.error("Update product error:", error);

            setApiError(
                error.response?.data?.message ||
                "Unable to update product. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading product details...</p>;
    }

    return (

        <div className="add-product-page">

            <div className="add-product-heading">

                <button
                    type="button"
                    className="back-btn"
                    onClick={() => navigate("/admin/products")}
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </button>

                <h1>Edit Product</h1>

                <p>Update your product information and inventory.</p>

            </div>

            {apiError && (
                <p className="form-api-error">{apiError}</p>
            )}

            <form
                className="add-product-form"
                onSubmit={handleSubmit}
                noValidate
            >

                {/* BASIC INFORMATION */}

                <div className="form-section">

                    <h2>Basic Information</h2>

                    <div className="form-group">

                        <label>Product Name *</label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter product name"
                        />

                        {errors.name && <small>{errors.name}</small>}

                    </div>

                    <div className="form-group">

                        <label>Description *</label>

                        <textarea
                            name="description"
                            rows="5"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter product description"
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
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Example: Electronics"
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
                                value={formData.badge}
                                onChange={handleChange}
                                placeholder="Example: Best Seller"
                            />

                        </div>

                    </div>

                </div>

                {/* PRICE AND STOCK */}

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
                                value={formData.price}
                                onChange={handleChange}
                            />

                            {errors.price && (
                                <small>{errors.price}</small>
                            )}

                        </div>

                        <div className="form-group">

                            <label>Stock Quantity *</label>

                            <input
                                type="number"
                                name="stock"
                                min="0"
                                step="1"
                                value={formData.stock}
                                onChange={handleChange}
                            />

                            {errors.stock && (
                                <small>{errors.stock}</small>
                            )}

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

                        {errors.rating && (
                            <small>{errors.rating}</small>
                        )}

                    </div>

                </div>

                {/* IMAGE */}

                <div className="form-section">

                    <h2>Product Image</h2>

                    <div className="form-group">

                        <label>Image URL *</label>

                        <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/product.jpg"
                        />

                        {errors.image && (
                            <small>{errors.image}</small>
                        )}

                        {formData.image && !errors.image && (
                            <img
                                src={formData.image}
                                alt="Product preview"
                                className="product-image-preview"
                                onError={e => {
                                    e.currentTarget.style.display = "none";
                                }}
                                onLoad={e => {
                                    e.currentTarget.style.display = "block";
                                }}
                            />
                        )}

                    </div>

                </div>

                {/* PRODUCT STATUS */}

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

                {/* ACTIONS */}

                <div className="form-actions">

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate("/admin/products")}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="save-product-btn"
                        disabled={saving}
                    >
                        <Save size={18} />

                        {saving ? "Updating..." : "Update Product"}

                    </button>

                </div>

            </form>

        </div>
    );
}

export default EditProduct;
