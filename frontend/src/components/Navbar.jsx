
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    ShoppingCart,
    Search,
    User,
    Menu,
    LogOut
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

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

                    <button
                        className="icon-btn"
                        aria-label="Search"
                        onClick={() => navigate("/products")}
                    >
                        <Search size={21} />
                    </button>

                    {user ? (
                        <>
                            <span className="nav-user">
                                <User size={18} />
                                {user.name}
                            </span>

                            {user.role === "admin" && (
                                <Link to="/admin" className="icon-btn">
                                    Admin
                                </Link>
                            )}

                            <button
                                className="icon-btn"
                                onClick={handleLogout}
                                aria-label="Logout"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="icon-btn"
                            aria-label="Login"
                        >
                            <User size={21} />
                        </Link>
                    )}

                    <Link to="/cart" className="cart-btn">
                        <ShoppingCart size={20} />
                        <span>Cart</span>

                        <span className="cart-count">
                            {cartCount}
                        </span>
                    </Link>

                    <button
                        className="icon-btn mobile-menu"
                        aria-label="Menu"
                    >
                        <Menu size={22} />
                    </button>

                </div>
            </div>
        </header>
    );
}

export default Navbar;
