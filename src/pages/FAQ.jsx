import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const faqs = [
  { category: "Shopping", question: "Are all devices checked before they are listed?", answer: "Yes. Every device listed on TechMarket is inspected for its condition, core functionality, and the details shown in its listing before it is made available." },
  { category: "Shopping", question: "Can I return a device if it is not right for me?", answer: "Yes. Eligible purchases include a 30-day return window. Start a return from your account or contact our support team and we will guide you through the next steps." },
  { category: "Shopping", question: "How do I compare devices before buying?", answer: "Open the Compare page and choose up to three devices. You can review their processor, memory, storage, display, condition, and price side by side." },
  { category: "Orders", question: "How can I track my order?", answer: "Once your order has been dispatched, tracking details are available in your account. We also send important order updates to the email address used at checkout." },
  { category: "Orders", question: "How long does delivery take?", answer: "Delivery times depend on your location and the product. Most orders are processed promptly and include tracking once they are on their way." },
  { category: "Repairs", question: "What types of devices do you repair?", answer: "Our technicians can help with laptops, desktop PCs, monitors, and common accessories. Submit a repair request with your device and issue for a clear assessment." },
  { category: "Repairs", question: "Do repairs come with a warranty?", answer: "Yes. Our completed repairs are backed by a 90-day repair warranty, giving you confidence in the work carried out by our technicians." },
  { category: "Selling", question: "How do I sell my computer through TechMarket?", answer: "Start on the Sell Your PC page and tell us about your device and its condition. We will review the details and provide a clear next step for your quote." },
  { category: "Account", question: "Where can I update my profile details?", answer: "Sign in and open My Account to update your personal information, view order history, and manage your preferences." },
];

const categories = ["All", "Shopping", "Orders", "Repairs", "Selling", "Account"];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);

  const visibleFaqs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return faqs.filter((faq) => (activeCategory === "All" || faq.category === activeCategory) && (!term || `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase().includes(term)));
  }, [activeCategory, search]);

  return <><Navbar /><main className="faq-page">
    <section className="faq-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> Frequently asked questions</div><div className="row align-items-center g-4"><div className="col-lg-7"><span className="section-label">HELP CENTRE</span><h1>Answers, made <span>simple.</span></h1><p>Find quick answers about shopping, orders, repairs, selling a device, and your TechMarket account.</p></div><div className="col-lg-5"><div className="faq-hero-search"><i className="bi bi-search"></i><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for an answer..." aria-label="Search frequently asked questions" />{search && <button type="button" onClick={() => setSearch("")} aria-label="Clear FAQ search"><i className="bi bi-x-lg"></i></button>}</div></div></div></div></section>
    <section className="faq-content"><div className="container"><div className="faq-layout"><aside className="faq-categories"><span>HELP TOPICS</span>{categories.map((category) => <button type="button" key={category} className={activeCategory === category ? "active" : ""} onClick={() => { setActiveCategory(category); setOpenQuestion(null); }}>{category}<i className="bi bi-chevron-right"></i></button>)}</aside><div className="faq-list-area"><div className="faq-list-heading"><div><span className="section-label">{activeCategory === "All" ? "ALL TOPICS" : activeCategory.toUpperCase()}</span><h2>{search ? "Search results" : activeCategory === "All" ? "Frequently asked questions" : `${activeCategory} help`}</h2></div><span>{visibleFaqs.length} {visibleFaqs.length === 1 ? "answer" : "answers"}</span></div>{visibleFaqs.length ? <div className="faq-list">{visibleFaqs.map((faq, index) => { const id = `${faq.category}-${index}`; const isOpen = openQuestion === id; return <article className={`faq-item ${isOpen ? "open" : ""}`} key={`${faq.category}-${faq.question}`}><button type="button" onClick={() => setOpenQuestion(isOpen ? null : id)} aria-expanded={isOpen}><span><small>{faq.category}</small>{faq.question}</span><i className={`bi ${isOpen ? "bi-dash-lg" : "bi-plus-lg"}`}></i></button>{isOpen && <p>{faq.answer}</p>}</article>; })}</div> : <div className="faq-empty"><i className="bi bi-search"></i><h2>No answers found</h2><p>Try a different search or browse another help topic.</p><button type="button" onClick={() => { setSearch(""); setActiveCategory("All"); }}>Clear search</button></div>}</div></div></div></section>
    <section className="faq-contact"><div className="container"><div><i className="bi bi-chat-square-text"></i><span><strong>Still need a hand?</strong><small>Our support team is ready to help with anything you cannot find here.</small></span></div><Link className="btn btn-primary-custom" to="/contact">Contact support <i className="bi bi-arrow-right ms-2"></i></Link></div></section>
  </main><Footer /></>;
}

export default FAQ;
