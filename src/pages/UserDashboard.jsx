import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stats = [
    { icon: "bi-box-seam", value: "12", label: "Orders placed", tone: "blue" },
    { icon: "bi-heart", value: "03", label: "Saved devices", tone: "rose" },
    { icon: "bi-wallet2", value: "₹1.4L", label: "Total spent", tone: "green" },
    { icon: "bi-trophy", value: "4.9/5", label: "Average rating", tone: "amber" },
];

const recentOrders = [
    { id: "TM-48291", product: "MacBook Air M2", date: "12 Aug 2026", price: "₹82,999", status: "Delivered", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80" },
    { id: "TM-46984", product: "Logitech MX Master 3S", date: "29 Jul 2026", price: "₹8,495", status: "Shipped", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80" },
    { id: "TM-45602", product: "Dell XPS 13", date: "18 Jul 2026", price: "₹1,09,999", status: "Reviewing", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=80" },
];

const watchlist = [
    { name: "ASUS ROG Zephyrus", price: "₹1,29,999", status: "In stock", image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=300&q=80" },
    { name: "ThinkPad X1 Carbon", price: "₹71,999", status: "Price drop", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=300&q=80" },
    { name: "Apple Studio Display", price: "₹1,49,999", status: "New arrival", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=300&q=80" },
];

const activity = [
    { title: "New device alert", detail: "ASUS ROG Zephyrus is back in stock and ready to ship.", time: "2 hours ago", icon: "bi-bell" },
    { title: "Wishlist reminder", detail: "Your saved item, ThinkPad X1 Carbon, is 8% lower than last week.", time: "Yesterday", icon: "bi-heart" },
    { title: "Order confirmed", detail: "Your MacBook Air M2 order was confirmed and is being packed.", time: "3 days ago", icon: "bi-box-seam" },
];

const quickActions = [
    ["bi-search", "Browse devices", "/products"],
    ["bi-arrow-repeat", "Compare models", "/compare"],
    ["bi-headset", "Book repair", "/repair"],
    ["bi-cash-stack", "Sell your PC", "/sell"],
];

function UserDashboard() {
    return (
        <>
            <Navbar />

            <main className="dashboard-page">
                <section className="dashboard-hero">
                    <div className="container">
                        <div className="breadcrumbs">
                            <span>Home</span>
                            <i className="bi bi-chevron-right"></i>
                            <span>Dashboard</span>
                        </div>

                        <div className="dashboard-welcome">
                            <div>
                                <span className="section-label">MY ACCOUNT</span>
                                <h1>
                                    Welcome back, <span>Arjun</span>.
                                </h1>
                                <p>
                                    Track your orders, saved tech and upcoming deals in one place.
                                </p>
                            </div>

                            <Link className="dashboard-profile-link" to="/profile">
                                <i className="bi bi-person-circle"></i>
                                View profile
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="dashboard-content">
                    <div className="container">
                        <div className="dashboard-update">
                            <i className="bi bi-bell-fill"></i>
                            <div>
                                <strong>Delivery update</strong>
                                <span>Your MacBook Air order is on the way and will arrive tomorrow.</span>
                            </div>
                            <Link to="/profile">Track order <i className="bi bi-arrow-right"></i></Link>
                            <button type="button" aria-label="Dismiss notification">Dismiss</button>
                        </div>

                        <div className="row g-4">
                            {stats.map((stat) => (
                                <div className="col-sm-6 col-xl-3" key={stat.label}>
                                    <div className="dashboard-stat">
                                        <i className={`bi ${stat.icon}`} style={{ background: stat.tone === "blue" ? "#eff6ff" : stat.tone === "rose" ? "#fff1f2" : stat.tone === "green" ? "#ecfdf5" : "#fff7ed", color: stat.tone === "blue" ? "#2563eb" : stat.tone === "rose" ? "#e11d48" : stat.tone === "green" ? "#16a34a" : "#d97706" }}></i>
                                        <div>
                                            <strong>{stat.value}</strong>
                                            <small>{stat.label}</small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="dashboard-main-row row g-4">
                            <div className="col-lg-8">
                                <div className="dashboard-panel">
                                    <div className="dashboard-panel-header">
                                        <div>
                                            <span className="section-label">RECENT ACTIVITY</span>
                                            <h3>Latest updates</h3>
                                        </div>
                                        <Link to="/products">View all <i className="bi bi-arrow-right"></i></Link>
                                    </div>

                                    <div className="dashboard-activity-list">
                                        {activity.map((item) => (
                                            <div className="dashboard-activity-item" key={item.title}>
                                                <i className={`bi ${item.icon}`}></i>
                                                <div>
                                                    <strong>{item.title}</strong>
                                                    <p>{item.detail}</p>
                                                </div>
                                                <span>{item.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4">
                                <div className="dashboard-panel">
                                    <div className="dashboard-panel-header compact">
                                        <div>
                                            <span className="section-label">QUICK ACTIONS</span>
                                            <h3>Tools</h3>
                                        </div>
                                    </div>

                                    <div className="dashboard-actions">
                                        {quickActions.map(([icon, label, link]) => (
                                            <Link key={label} to={link} className="dashboard-action-item">
                                                <i className={`bi ${icon}`}></i>
                                                <span>{label}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-main-row row g-4">
                            <div className="col-lg-7">
                                <div className="dashboard-panel">
                                    <div className="dashboard-panel-header">
                                        <div>
                                            <span className="section-label">ORDER HISTORY</span>
                                            <h3>Recent purchases</h3>
                                        </div>
                                        <Link to="/profile">See all orders <i className="bi bi-arrow-right"></i></Link>
                                    </div>

                                    <div className="dashboard-orders-list">
                                        {recentOrders.map((order) => (
                                            <article className="dashboard-order" key={order.id}>
                                                <img src={order.image} alt={order.product} />
                                                <div className="dashboard-order-copy">
                                                    <strong>{order.product}</strong>
                                                    <span>
                                                        {order.id} · {order.date}
                                                    </span>
                                                </div>
                                                <div className="dashboard-order-status">
                                                    <span className={order.status === "Delivered" ? "status-success" : order.status === "Shipped" ? "status-info" : "status-warn"}>{order.status}</span>
                                                </div>
                                                <b>{order.price}</b>
                                            </article>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-5">
                                <div className="dashboard-panel">
                                    <div className="dashboard-panel-header compact">
                                        <div>
                                            <span className="section-label">WATCHLIST</span>
                                            <h3>Saved items</h3>
                                        </div>
                                        <Link to="/wishlist">Manage <i className="bi bi-arrow-right"></i></Link>
                                    </div>

                                    <div className="dashboard-watchlist">
                                        {watchlist.map((item) => (
                                            <div className="dashboard-watch-item" key={item.name}>
                                                <img src={item.image} alt={item.name} />
                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <span>{item.price}</span>
                                                </div>
                                                <em>{item.status}</em>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default UserDashboard;
