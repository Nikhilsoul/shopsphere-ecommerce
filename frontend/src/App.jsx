
import { Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminLayout from "./components/admin/AdminLayout";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";

function Placeholder({ title }) {
    return (
        <div className="placeholder-page">
            <h1>{title}</h1>
            <p>This feature will be developed in a future phase.</p>
        </div>
    );
}

function MainLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    );
}

function App() {
    return (
        <Routes>
            {/* Customer Layout */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />

                <Route
                    path="/cart"
                    element={<Placeholder title="Shopping Cart" />}
                />

                <Route
                    path="/login"
                    element={<Placeholder title="Login" />}
                />

                <Route
                    path="/register"
                    element={<Placeholder title="Register" />}
                />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />
            </Route>
            <Route path="/admin/products" element={<AdminProducts />} />
            
        </Routes>
    );
}

export default App;
