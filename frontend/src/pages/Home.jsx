import { useEffect, useState } from "react";

import {
    ArrowRight,
    Truck,
    ShieldCheck,
    Headphones
} from "lucide-react";

import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

function Home() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProducts = async () => {
            try {

                const response = await getProducts();

                setProducts(response.products || []);

            } catch (error) {

                console.error("Product fetching error:", error);

                setError("Unable to load products. Please try again.");

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    return (
        <main>

            <section className="hero">
                <div className="hero-content">
                    <span className="hero-tag">
                        WELCOME TO SHOPSPHERE
                    </span>

                    <h1>
                        Discover Your
                        <span> Everyday Style.</span>
                    </h1>

                    <p>
                        Explore premium products, discover new trends
                        and enjoy a seamless shopping experience.
                    </p>

                    <a href="#featured" className="primary-btn">
                        Explore Collection
                        <ArrowRight size={19} />
                    </a>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                        alt="ShopSphere shopping collection"
                    />
                </div>
            </section>

            <section className="features">

                <div className="feature">
                    <Truck size={27} />
                    <div>
                        <h4>Free Delivery</h4>
                        <p>On orders above ₹999</p>
                    </div>
                </div>

                <div className="feature">
                    <ShieldCheck size={27} />
                    <div>
                        <h4>Secure Payments</h4>
                        <p>100% secure checkout</p>
                    </div>
                </div>

                <div className="feature">
                    <Headphones size={27} />
                    <div>
                        <h4>24/7 Support</h4>
                        <p>We're here to help</p>
                    </div>
                </div>

            </section>

            <section className="products-section" id="featured">

                <div className="section-heading">
                    <div>
                        <span className="section-tag">
                            OUR COLLECTION
                        </span>

                        <h2>Featured Products</h2>

                        <p>
                            Handpicked products for your everyday needs.
                        </p>
                    </div>

                    <a href="/products" className="view-all">
                        View All <ArrowRight size={17} />
                    </a>
                </div>

                {loading && <p>Loading products...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && products.length === 0 && (
                    <p>No products available currently.</p>
                )}

                {!loading && !error && products.length > 0 && (
                    <div className="product-grid">

                        {products.slice(0, 8).map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                            />
                        ))}

                    </div>
                )}

            </section>

        </main>
    );
}

export default Home;