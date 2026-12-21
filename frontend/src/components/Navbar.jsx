
import { useState } from "react";
import {
  Link,
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X
} from "lucide-react";

function Navbar() {

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchTerm.trim();

    if (!query) return;

    navigate(
      `/products?search=${encodeURIComponent(query)}`
    );

    setShowSearch(false);
    setSearchTerm("");
  };

  return (
    <header className="navbar">

      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="logo">
          Shop<span>Sphere</span>
        </Link>

        {/* Navigation */}
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <a href="/#categories">Categories</a>
          <a href="/#footer">About</a>
        </nav>

        {/* Actions */}
        <div className="nav-actions">

          {/* Search Toggle */}
          <button
            className="icon-btn"
            aria-label="Open search"
            onClick={() => setShowSearch(!showSearch)}
          >
            {showSearch ? (
              <X size={21} />
            ) : (
              <Search size={21} />
            )}
          </button>

          <Link
            to="/login"
            className="icon-btn"
            aria-label="Account"
          >
            <User size={21} />
          </Link>

          <Link to="/cart" className="cart-btn">
            <ShoppingCart size={20} />
            <span>Cart</span>
            <span className="cart-count">0</span>
          </Link>

          <button
            className="icon-btn mobile-menu"
            aria-label="Menu"
          >
            <Menu size={22} />
          </button>

        </div>

      </div>

      {/* Search Panel */}
      {showSearch && (
        <div className="search-panel">

          <form
            className="header-search-form"
            onSubmit={handleSearch}
          >

            <Search size={20} />

            <input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              autoFocus
            />

            <button type="submit">
              Search
            </button>

          </form>

        </div>
      )}

    </header>
  );
}

export default Navbar;
