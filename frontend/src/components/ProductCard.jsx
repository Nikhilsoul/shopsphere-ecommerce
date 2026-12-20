import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

function ProductCard({ product }) {
    return (
        <div className="product-card">

            <div className="product-image">
                <img src={product.image} alt={product.name} />

                {product.badge && (
                    <span className="product-badge">
                        {product.badge}
                    </span>
                )}
            </div>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <Link to={`/products/${product._id}`}>
                    <h3>{product.name}</h3>
                </Link>

                <div className="product-rating">
                    <Star size={15} fill="currentColor" />
                    <span>{product.rating}</span>
                </div>

                <div className="product-bottom">
                    <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <button
                        className="add-cart-btn"
                        aria-label="Add to cart"
                    >
                        <ShoppingBag size={18} />
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ProductCard;