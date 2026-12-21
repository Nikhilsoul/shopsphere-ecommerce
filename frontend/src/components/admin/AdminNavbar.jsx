import { Bell, UserCircle } from "lucide-react";

function AdminNavbar() {
    return (
        <header className="admin-navbar">
            <div>
                <h3>Admin Panel</h3>
                <p>Manage your store efficiently</p>
            </div>

            <div className="admin-navbar-actions">
                <button aria-label="Notifications">
                    <Bell size={21} />
                </button>

                <div className="admin-profile">
                    <UserCircle size={28} />
                    <span>Admin</span>
                </div>
            </div>
        </header>
    );
}

export default AdminNavbar;