
import { useEffect, useState } from "react";
import {
    Package,
    CheckCircle,
    AlertTriangle,
    Boxes
} from "lucide-react";

import { getProducts } from "../../services/productService";

function AdminDashboard() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const response = await getProducts();

                setProducts(response.products || []);

            } catch (err) {
                console.error(err);
                setError("Unable to load dashboard data.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    const totalProducts = products.length;

    const activeProducts = products.filter(
        product => product.isActive !== false
    ).length;

    const lowStockProducts = products.filter(
        product => product.stock <= 5
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0),
        0
    );

    const stats = [
        {
            title: "Total Products",
            value: totalProducts,
            icon: Package
        },
        {
            title: "Active Products",
            value: activeProducts,
            icon: CheckCircle
        },
        {
            title: "Low Stock",
            value: lowStockProducts,
            icon: AlertTriangle
        },
        {
            title: "Total Inventory",
            value: totalStock,
            icon: Boxes
        }
    ];

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="dashboard-page">

            <div className="dashboard-heading">
                <div>
                    <h1>Dashboard Overview</h1>
                    <p>Here's what's happening with your store.</p>
                </div>
            </div>

            <div className="dashboard-stats">

                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={index}>
                            <div className="stat-info">
                                <p>{stat.title}</p>
                                <h2>{stat.value}</h2>
                            </div>

                            <div className="stat-icon">
                                <Icon size={25} />
                            </div>
                        </div>
                    );
                })}

            </div>

            <div className="recent-products">

                <div className="recent-products-heading">
                    <h2>Recent Products</h2>
                    <span>{totalProducts} products loaded</span>
                </div>

                {products.length === 0 ? (
                    <p>No products found.</p>
                ) : (

                    <div className="admin-table-wrapper">

                        <table className="admin-table">

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {products.slice(0, 5).map(product => (

                                    <tr key={product._id}>

                                        <td>{product.name}</td>

                                        <td>{product.category}</td>

                                        <td>
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </td>

                                        <td>{product.stock}</td>

                                        <td>
                                            <span className={
                                                product.isActive === false
                                                    ? "status inactive"
                                                    : "status active"
                                            }>
                                                {product.isActive === false
                                                    ? "Inactive"
                                                    : "Active"}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default AdminDashboard;
