import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  { icon: "bi-laptop", title: "Laptops", count: "1,250+", description: "Portable performance for work, study and everything in between.", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80", color: "blue" },
  { icon: "bi-pc-display", title: "Desktop PCs", count: "850+", description: "Reliable home and office desktops built to keep up with you.", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=80", color: "violet" },
  { icon: "bi-controller", title: "Gaming", count: "620+", description: "High-performance machines and gear for your next level.", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80", color: "pink" },
  { icon: "bi-keyboard", title: "Accessories", count: "2,500+", description: "Essential extras to create the setup that feels like yours.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80", color: "orange" },
  { icon: "bi-display", title: "Monitors", count: "430+", description: "Crisp displays for focused work, entertainment and play.", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80", color: "teal" },
  { icon: "bi-cpu", title: "PC Components", count: "780+", description: "Upgrade your build with parts selected for performance.", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80", color: "green" },
];

function Categories() {
  return <><Navbar /><main className="categories-page">
    <section className="categories-hero"><div className="container"><div className="breadcrumbs"><span>Home</span><i className="bi bi-chevron-right"></i> Categories</div><div className="row align-items-center g-4"><div className="col-lg-8"><span className="section-label">SHOP BY CATEGORY</span><h1>Everything tech, <span>all in one place.</span></h1><p>Explore a curated range of devices and components. Whatever you need, there is a better way to find it here.</p></div><div className="col-lg-4"><div className="category-total"><i className="bi bi-box-seam"></i><div><strong>6,400+</strong><span>devices and accessories</span></div></div></div></div></div></section>
    <section className="categories-explore"><div className="container"><div className="categories-intro"><div><span className="section-label">EXPLORE THE STORE</span><h2>What are you looking for?</h2></div><p>Discover technology chosen for every setup, budget and ambition.</p></div><div className="row g-4">{categories.map((category) => <div className="col-md-6 col-lg-4" key={category.title}><article className={`category-feature-card ${category.color}`}><img src={category.image} alt="" /><div className="category-feature-overlay"></div><div className="category-feature-content"><div className="category-feature-icon"><i className={`bi ${category.icon}`}></i></div><span>{category.count} PRODUCTS</span><h3>{category.title}</h3><p>{category.description}</p><Link to="/products">Explore category <i className="bi bi-arrow-right"></i></Link></div></article></div>)}</div></div></section>
    <section className="category-help"><div className="container"><div className="category-help-card"><div><span className="section-label">NEED A HAND?</span><h2>Not sure what you need?</h2><p>Tell us what you are looking to do and we will help you choose the right device.</p></div><Link to="/products" className="btn btn-primary-custom">Browse all products <i className="bi bi-arrow-right ms-2"></i></Link></div></div></section>
  </main><Footer /></>;
}

export default Categories;
