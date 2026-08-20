import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const savedProducts = [
  { id: 1, name: "MacBook Air M2", brand: "Apple", processor: "Apple M2", ram: "8GB RAM", price: 82999, condition: "Like New", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "ASUS ROG Strix G15", brand: "ASUS", processor: "Ryzen 7", ram: "16GB RAM", price: 86999, condition: "Like New", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "ThinkPad X1 Carbon", brand: "Lenovo", processor: "Intel i7", ram: "16GB RAM", price: 71999, condition: "Excellent", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80" },
];

function Wishlist() {
  const [products, setProducts] = useState(savedProducts);
  const [notice, setNotice] = useState("");
  const removeProduct = (id) => { setProducts((current) => current.filter((product) => product.id !== id)); setNotice("Item removed from your wishlist."); };

  return <><Navbar /><main className="wishlist-page">
    <section className="wishlist-hero"><div className="container"><div className="breadcrumbs"><span>Home</span><i className="bi bi-chevron-right"></i> Wishlist</div><span className="section-label">YOUR SAVED ITEMS</span><h1>Products you <span>love.</span></h1><p>Keep track of devices that caught your eye and come back when the time feels right.</p></div></section>
    <section className="wishlist-content"><div className="container">{notice && <div className="wishlist-notice"><i className="bi bi-check-circle-fill"></i>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}{products.length ? <><div className="wishlist-toolbar"><div><p>YOUR WISHLIST</p><h2>{products.length} saved {products.length === 1 ? "item" : "items"}</h2></div><button onClick={() => { setProducts([]); setNotice("Your wishlist has been cleared."); }}><i className="bi bi-trash3"></i> Clear wishlist</button></div><div className="row g-4">{products.map((product) => <div className="col-sm-6 col-lg-4" key={product.id}><div className="wishlist-product"><button className="remove-wishlist-item" onClick={() => removeProduct(product.id)} aria-label={`Remove ${product.name}`}><i className="bi bi-x-lg"></i></button><ProductCard product={product} /></div></div>)}</div><div className="wishlist-browse"><div><i className="bi bi-stars"></i><span>New devices are added every day.</span></div><Link to="/products">Continue browsing <i className="bi bi-arrow-right"></i></Link></div></> : <div className="wishlist-empty"><div className="empty-heart"><i className="bi bi-heart"></i></div><span className="section-label">NOTHING SAVED YET</span><h2>Your wishlist is waiting.</h2><p>Save products you love so they are easy to find when you are ready.</p><Link className="btn btn-primary-custom" to="/products">Explore the marketplace <i className="bi bi-arrow-right ms-2"></i></Link></div>}</div></section>
    <section className="wishlist-perks"><div className="container"><div className="row g-3">{[["bi-bell", "Stay in the loop", "Get notified when prices change."], ["bi-shield-check", "Shop with confidence", "Every listing is quality checked."], ["bi-arrow-repeat", "Come back anytime", "Your saved picks are here for you."]].map(([icon, title, text]) => <div className="col-md-4" key={title}><div className="wishlist-perk"><i className={`bi ${icon}`}></i><div><h6>{title}</h6><p>{text}</p></div></div></div>)}</div></div></section>
  </main><Footer /></>;
}

export default Wishlist;
