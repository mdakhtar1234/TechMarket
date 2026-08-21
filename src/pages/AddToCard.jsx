import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const initialItems = [
    { id: 1, name: "MacBook Air M2", detail: "Space Grey | 8GB | 256GB SSD", price: 82999, quantity: 1, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "ASUS ROG Strix G15", detail: "RTX 3060 | 16GB | 1TB SSD", price: 86999, quantity: 1, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=500&q=80" },
];

function AddToCard() {
    const [items, setItems] = useState(initialItems);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = items.length ? 799 : 0;
    const tax = Math.round(subtotal * 0.08);
    const total = subtotal + shipping + tax;

    const changeQuantity = (id, amount) => setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
    const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));

    return <><Navbar /><main className="cart-page"><section className="cart-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i><span>Cart</span></div><span className="section-label">YOUR SELECTION</span><h1>Your shopping <span>cart.</span></h1><p>Review your devices before moving to our secure checkout.</p></div></section><section className="cart-content"><div className="container"><div className="cart-layout"><div className="cart-items-panel"><div className="cart-panel-heading"><div><span className="section-label">{items.length} ITEMS</span><h2>Ready when you are</h2></div><Link to="/products"><i className="bi bi-arrow-left"></i> Continue shopping</Link></div>{items.length ? items.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-item-info"><span className="section-label">QUALITY CHECKED</span><h3>{item.name}</h3><p>{item.detail}</p><strong>INR {item.price.toLocaleString("en-IN")}</strong></div><div className="cart-item-controls"><div className="cart-quantity"><button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>-</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>+</button></div><button type="button" className="cart-remove" onClick={() => removeItem(item.id)}>Remove</button></div></article>) : <div className="cart-empty"><i className="bi bi-bag"></i><h2>Your cart is empty</h2><p>Find a device that fits your work, play, or next big idea.</p><Link to="/products" className="btn btn-primary-custom">Browse marketplace</Link></div>}</div><aside className="cart-summary"><span className="section-label">SUMMARY</span><h2>Order total</h2><div className="cart-summary-row"><span>Subtotal</span><strong>INR {subtotal.toLocaleString("en-IN")}</strong></div><div className="cart-summary-row"><span>Shipping</span><strong>INR {shipping.toLocaleString("en-IN")}</strong></div><div className="cart-summary-row"><span>Estimated tax</span><strong>INR {tax.toLocaleString("en-IN")}</strong></div><div className="cart-total"><span>Total</span><strong>INR {total.toLocaleString("en-IN")}</strong></div><Link to={items.length ? "/checkout" : "/products"} className="btn btn-primary-custom cart-checkout">{items.length ? "Continue to checkout" : "Browse products"}<i className="bi bi-arrow-right"></i></Link><div className="cart-trust"><i className="bi bi-shield-check"></i><span>Secure payment, verified devices, and 30-day returns.</span></div></aside></div></div></section></main><Footer /></>;
}

export default AddToCard;
