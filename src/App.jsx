import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import RepairServices from "./pages/RepairServices";
import SellProduct from "./pages/SellProduct";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Compare from "./pages/Compare";
import Contact from "./pages/Contact";
import UserDashboard from "./pages/UserDashboard";
import Checkout from "./pages/Checkout";
import FAQ from "./pages/FAQ";
import ProductDetails from "./pages/ProductDetails";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import OrderDetailsByUser from "./pages/OrderDetailsByUser";
import PamentProcess from "./pages/PamentProcess";
import AddToCard from "./pages/AddToCard";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/repair" element={<RepairServices />} />
        <Route path="/sell" element={<SellProduct />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<AddToCard />} />
        <Route path="/payment" element={<PamentProcess />} />
        <Route path="/orders/:id" element={<OrderDetailsByUser />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
