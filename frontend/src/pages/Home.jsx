import { ArrowRight, Truck, ShieldCheck, Headphones } from "lucide-react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    rating: 4.8,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Premium Wrist Watch",
    category: "Accessories",
    price: 3299,
    rating: 4.6,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Fashion",
    price: 2799,
    rating: 4.7,
    badge: "",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 4,
    name: "Modern Backpack",
    category: "Lifestyle",
    price: 1899,
    rating: 4.5,
    badge: "New",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  }
];

function Home() {
  return (
    <main>

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO SHOPSPHERE</span>

          <h1>
            Discover Your
            <span> Everyday Style.</span>
          </h1>

          <p>
            Explore premium products, discover new trends
            and enjoy a seamless shopping experience.
          </p>

          <a href="#featured" className="primary-btn">
            Explore Collection <ArrowRight size={19} />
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
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Featured Products</h2>
            <p>Handpicked products for your everyday needs.</p>
          </div>

          <a href="/products" className="view-all">
            View All <ArrowRight size={17} />
          </a>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </main>
  );
}

export default Home;