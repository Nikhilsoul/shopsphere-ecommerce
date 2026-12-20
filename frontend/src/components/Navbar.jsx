import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Search, User, Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="logo">
          Shop<span>Sphere</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <a href="#categories">Categories</a>
          <a href="#footer">About</a>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search">
            <Search size={21} />
          </button>

          <Link to="/login" className="icon-btn" aria-label="Account">
            <User size={21} />
          </Link>

          <Link to="/cart" className="cart-btn">
            <ShoppingCart size={20} />
            <span>Cart</span>
            <span className="cart-count">0</span>
          </Link>

          <button className="icon-btn mobile-menu" aria-label="Menu">
            <Menu size={22} />
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;