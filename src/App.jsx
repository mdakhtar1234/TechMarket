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
import Dashboard from "./pages/Dashboard";
import FAQ from "./pages/FAQ";
import ProductDetails from "./pages/ProductDetails";
import Terms from "./pages/Terms";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/products/:id" element={<ProductDetails/>} />
        <Route path="/categories" element={<Categories/>} />
        <Route path="/repair" element={<RepairServices/>} />
        <Route path="/sell" element={<SellProduct/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/compare" element={<Compare/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/faq" element={<FAQ/>} />
        <Route path="/terms" element={<Terms/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
