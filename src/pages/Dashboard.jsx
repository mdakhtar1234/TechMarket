import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const recentOrders = [
  { id: "TM-48291", product: "MacBook Air M2", date: "12 August 2026", price: "₹82,999", status: "Delivered", icon: "bi-check2-circle", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=200&q=80" },
  { id: "TM-46984", product: "Logitech MX Master 3S", date: "29 July 2026", price: "₹8,495", status: "Delivered", icon: "bi-check2-circle", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=200&q=80" },
];

const savedDevices = [
  { name: "ASUS ROG Strix G15", details: "Ryzen 7 · 16GB RAM", price: "₹86,999", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=300&q=80" },
  { name: "ThinkPad X1 Carbon", details: "Intel i7 · 16GB RAM", price: "₹71,999", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=300&q=80" },
];

function Dashboard() {
  const [showUpdate, setShowUpdate] = useState(true);

  return <><Navbar /><main className="dashboard-page">
    <section className="dashboard-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> Dashboard</div><div className="dashboard-welcome"><div><span className="section-label">MY DASHBOARD</span><h1>Good morning, <span>Arjun.</span></h1><p>Here is a quick look at your TechMarket activity.</p></div><Link to="/profile" className="dashboard-profile-link"><i className="bi bi-person-circle"></i> Manage profile</Link></div></div></section>
    <section className="dashboard-content"><div className="container">
      {showUpdate && <div className="dashboard-update"><i className="bi bi-stars"></i><div><strong>New devices matched to your wishlist</strong><span>We found fresh laptops and gaming PCs you may like.</span></div><Link to="/products">View matches <i className="bi bi-arrow-right"></i></Link><button type="button" onClick={() => setShowUpdate(false)} aria-label="Dismiss update"><i className="bi bi-x-lg"></i></button></div>}
      <div className="row g-4 dashboard-stats">{[["bi-box-seam", "2", "Orders placed", "View history"], ["bi-heart", "3", "Saved devices", "View wishlist"], ["bi-tools", "0", "Open repairs", "Book a repair"]].map(([icon, value, label, action]) => <div className="col-md-4" key={label}><article className="dashboard-stat"><i className={`bi ${icon}`}></i><div><strong>{value}</strong><span>{label}</span></div><small>{action} <i className="bi bi-arrow-right"></i></small></article></div>)}</div>
      <div className="row g-4 dashboard-main-row"><div className="col-lg-7"><section className="dashboard-panel"><div className="dashboard-panel-heading"><div><span className="section-label">RECENT ORDERS</span><h2>Your latest purchases</h2></div><Link to="/profile">View all <i className="bi bi-arrow-right"></i></Link></div><div className="dashboard-orders">{recentOrders.map((order) => <article className="dashboard-order" key={order.id}><img src={order.image} alt={order.product} /><div className="dashboard-order-info"><strong>{order.product}</strong><span>Order {order.id} · {order.date}</span></div><div className="dashboard-order-status"><b>{order.price}</b><em><i className={`bi ${order.icon}`}></i>{order.status}</em></div><Link aria-label={`View ${order.product} order`} to="/profile"><i className="bi bi-chevron-right"></i></Link></article>)}</div></section></div><div className="col-lg-5"><section className="dashboard-panel dashboard-next"><span className="section-label">WHAT'S NEXT</span><h2>Make your tech work harder.</h2><p>Find a device, arrange a repair, or turn your unused computer into value.</p><div><Link to="/products"><i className="bi bi-search"></i> Browse marketplace</Link><Link to="/repair"><i className="bi bi-tools"></i> Book a repair</Link><Link to="/sell"><i className="bi bi-arrow-repeat"></i> Sell your device</Link></div></section></div></div>
      <section className="dashboard-panel dashboard-saved"><div className="dashboard-panel-heading"><div><span className="section-label">SAVED FOR LATER</span><h2>Devices on your wishlist</h2></div><Link to="/wishlist">View wishlist <i className="bi bi-arrow-right"></i></Link></div><div className="row g-3">{savedDevices.map((device) => <div className="col-sm-6" key={device.name}><article className="dashboard-saved-device"><img src={device.image} alt={device.name} /><div><h3>{device.name}</h3><span>{device.details}</span><strong>{device.price}</strong></div><Link to="/products">View device <i className="bi bi-arrow-right"></i></Link></article></div>)}</div></section>
    </div></section>
  </main><Footer /></>;
}

export default Dashboard;
