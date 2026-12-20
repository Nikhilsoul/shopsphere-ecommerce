import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function Placeholder({ title }) {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>This page will be developed in the next milestone.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Placeholder title="All Products" />} />
        <Route path="/products/:id" element={<Placeholder title="Product Details" />} />
        <Route path="/cart" element={<Placeholder title="Shopping Cart" />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
        <Route path="/register" element={<Placeholder title="Register" />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;