import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const order = { id: "TM-48291", date: "12 Aug 2026", status: "Delivered", product: "MacBook Air M2", variant: "Space Grey · 16GB RAM · 512GB SSD", price: "₹82,999", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80" };

function OrderDetailsByUser() {
    const { id } = useParams();
    const orderId = id || order.id;
    return (
        <><Navbar /><main className="legal-page order-details-page"><section className="legal-hero"><div className="container"><div className="breadcrumbs"><Link to="/dashboard">Dashboard</Link><i className="bi bi-chevron-right"></i><span>Order details</span></div><span className="section-label">ORDER {orderId}</span><h1>Purchase <span>details.</span></h1><p>Everything you need to know about this order, from delivery progress to payment information.</p></div></section><section className="legal-content"><div className="container"><div className="row g-4"><div className="col-lg-8"><div className="legal-document"><div className="order-details-heading"><div><span className="section-label">DELIVERY STATUS</span><h2>Delivered successfully</h2><p>Delivered on 16 Aug 2026</p></div><span className="status-success">{order.status}</span></div><div className="order-progress"><span className="complete"><i className="bi bi-check"></i></span><span className="complete"><i className="bi bi-check"></i></span><span className="complete"><i className="bi bi-check"></i></span><span className="complete"><i className="bi bi-house-check"></i></span></div><div className="order-progress-labels"><span>Placed</span><span>Packed</span><span>Shipped</span><span>Delivered</span></div><div className="order-product"><img src={order.image} alt={order.product} /><div><span className="section-label">ITEM 01</span><h3>{order.product}</h3><p>{order.variant}</p><strong>{order.price}</strong></div></div><div className="order-info-grid"><div><span>Delivery address</span><strong>Arjun Mehta<br />12 Garden Avenue, Sector 18<br />Bengaluru, Karnataka 560102</strong></div><div><span>Payment</span><strong>Visa ending in 4242<br />Paid on 12 Aug 2026</strong></div></div></div></div><div className="col-lg-4"><aside className="legal-summary order-summary-card"><i className="bi bi-receipt-cutoff"></i><strong>Order summary</strong><span>Order placed {order.date}</span><span>Order number {orderId}</span><div className="order-total"><span>Total paid</span><b>{order.price}</b></div><Link to="/products">Continue shopping <i className="bi bi-arrow-right"></i></Link></aside></div></div></div></section></main><Footer /></>
    );
}

export default OrderDetailsByUser;
