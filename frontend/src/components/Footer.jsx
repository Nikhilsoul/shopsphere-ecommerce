import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div>
          <Link to="/" className="logo footer-logo">
            Shop<span>Sphere</span>
          </Link>
          <p>
            Your destination for quality products and
            a better online shopping experience.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 ShopSphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;