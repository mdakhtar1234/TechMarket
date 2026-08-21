import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const contactOptions = [
  ["bi-envelope", "Email us", "support@techmarket.example", "Usually replies within one business day."],
  ["bi-telephone", "Call us", "+91 80000 12345", "Mon–Sat, 9:00 AM to 6:00 PM IST"],
  ["bi-chat-dots", "Chat with us", "Start a conversation", "Get quick help with products and orders."],
];

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return <><Navbar /><main className="contact-page">
    <section className="contact-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> Contact</div><div className="row align-items-end g-4"><div className="col-lg-8"><span className="section-label">CONTACT TECHMARKET</span><h1>How can we <span>help?</span></h1><p>Questions about a device, an order, a repair, or selling your PC? Our team is here to make things simple.</p></div><div className="col-lg-4"><div className="contact-hero-note"><i className="bi bi-headset"></i><div><strong>Friendly, expert support</strong><span>Real answers from people who know tech.</span></div></div></div></div></div></section>
    <section className="contact-options"><div className="container"><div className="row g-4">{contactOptions.map(([icon, title, detail, description]) => <div className="col-md-4" key={title}><article className="contact-option"><i className={`bi ${icon}`}></i><h2>{title}</h2><strong>{detail}</strong><p>{description}</p></article></div>)}</div></div></section>
    <section className="contact-form-section"><div className="container"><div className="row g-5 align-items-start"><div className="col-lg-5"><span className="section-label">SEND A MESSAGE</span><h2>Tell us what you need.</h2><p>Choose a topic and share a few details. We will make sure your message reaches the right member of our team.</p><div className="contact-expectations"><div><i className="bi bi-clock"></i><span><strong>Quick response</strong><small>Most messages receive a reply within one business day.</small></span></div><div><i className="bi bi-shield-check"></i><span><strong>Your details stay private</strong><small>We only use your information to respond to your request.</small></span></div></div><Link to="/repair" className="contact-repair-link">Need a repair instead? Book a repair <i className="bi bi-arrow-right"></i></Link></div><div className="col-lg-6 offset-lg-1"><form className="contact-form" onSubmit={handleSubmit}>{submitted ? <div className="contact-success"><i className="bi bi-send-check"></i><span className="section-label">MESSAGE SENT</span><h3>Thanks{name ? `, ${name}` : ""}!</h3><p>We have received your message and will get back to you within one business day.</p><button type="button" onClick={() => setSubmitted(false)}>Send another message</button></div> : <><div className="contact-form-title"><h3>Contact support</h3><p>Fields marked with * are required.</p></div><div className="row g-3"><div className="col-sm-6"><label htmlFor="contact-name">Name *</label><input id="contact-name" value={name} onChange={(event) => setName(event.target.value)} required placeholder="Alex Morgan" /></div><div className="col-sm-6"><label htmlFor="contact-email">Email address *</label><input id="contact-email" type="email" required placeholder="you@example.com" /></div><div className="col-12"><label htmlFor="contact-topic">What can we help with? *</label><select id="contact-topic" required defaultValue=""><option value="" disabled>Select a topic</option><option>Product question</option><option>Order support</option><option>Repair service</option><option>Selling a device</option><option>Something else</option></select></div><div className="col-12"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" required rows="5" placeholder="Tell us a little more about how we can help..."></textarea></div></div><button className="btn btn-primary-custom w-100 mt-4" type="submit">Send message <i className="bi bi-arrow-right ms-2"></i></button></>}</form></div></div></div></section>
    <section className="contact-assurance"><div className="container"><div><i className="bi bi-stars"></i><span><strong>Looking for your next device?</strong><small>Browse quality-checked computers and accessories with clear specs and pricing.</small></span></div><Link to="/products">Explore the marketplace <i className="bi bi-arrow-right"></i></Link></div></section>
  </main><Footer /></>;
}

export default Contact;
