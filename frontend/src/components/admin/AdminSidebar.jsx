
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Settings,
    Store
} from "lucide-react";

function AdminSidebar() {
    return (
        <aside className="admin-sidebar">

            <div className="admin-logo">
                <Store size={25} />
                <h2>Shop<span>Sphere</span></h2>
            </div>

            <p className="sidebar-label">MAIN MENU</p>

            <nav className="admin-nav">

                <NavLink to="/admin" end>
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <NavLink to="/admin/products">
                    <Package size={19} />
                    Products
                </NavLink>

                <NavLink to="/admin/orders">
                    <ShoppingCart size={19} />
                    Orders
                </NavLink>

                <NavLink to="/admin/customers">
                    <Users size={19} />
                    Customers
                </NavLink>

                <NavLink to="/admin/settings">
                    <Settings size={19} />
                    Settings
                </NavLink>

            </nav>

            <div className="admin-sidebar-bottom">
                <p>ShopSphere Admin Panel</p>
                <small>Version 1.0</small>
            </div>

        </aside>
    );
}

export default AdminSidebar;
