import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  ["bi-laptop", "Laptop repair", "Screen replacements, charging issues, keyboard repairs and more."],
  ["bi-pc-display", "Desktop repair", "Diagnosis and reliable fixes for your home or office PC."],
  ["bi-shield-check", "Virus removal", "Remove malware and make your device secure again."],
  ["bi-arrow-up-circle", "Hardware upgrades", "More memory, faster storage, better graphics and beyond."],
];

function RepairServices() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <><Navbar /><main className="repair-page">
    <section className="repair-hero"><div className="container"><div className="breadcrumbs"><span>Home</span><i className="bi bi-chevron-right"></i> Repair services</div><div className="row align-items-center g-5"><div className="col-lg-7"><span className="section-label">EXPERT TECH SUPPORT</span><h1>We make your tech <span>work like new.</span></h1><p>From a cracked screen to a slow computer, our experienced technicians diagnose the issue and get you back on track.</p><div className="repair-hero-actions"><a href="#book-repair" className="btn btn-primary-custom">Book a repair <i className="bi bi-arrow-right ms-2"></i></a><a href="#services" className="repair-link">Explore services <i className="bi bi-arrow-down ms-1"></i></a></div><div className="repair-stats"><div><strong>10,000+</strong><span>devices repaired</span></div><div><strong>4.9/5</strong><span>customer rating</span></div><div><strong>90 days</strong><span>repair warranty</span></div></div></div><div className="col-lg-5"><div className="repair-hero-visual"><div className="repair-circle"></div><i className="bi bi-tools"></i><div className="repair-floating"><i className="bi bi-patch-check-fill"></i><div><strong>Certified technicians</strong><span>Quality work, guaranteed</span></div></div></div></div></div></div></section>
    <section className="repair-services" id="services"><div className="container"><div className="section-heading text-center"><span className="section-label">HOW WE CAN HELP</span><h2>Repair services for <span>every device.</span></h2><p>Professional care for the technology you rely on every day.</p></div><div className="row g-4 mt-3">{services.map(([icon, title, text]) => <div className="col-md-6 col-lg-3" key={title}><article className="repair-service-card"><div className="repair-service-icon"><i className={`bi ${icon}`}></i></div><h5>{title}</h5><p>{text}</p><a href="#book-repair">Book this service <i className="bi bi-arrow-right"></i></a></article></div>)}</div></div></section>
    <section className="repair-booking" id="book-repair"><div className="container"><div className="row g-5 align-items-center"><div className="col-lg-5"><span className="section-label">GET STARTED</span><h2>Tell us what is wrong.</h2><p>Send a repair request and a member of our team will contact you within one business day.</p><div className="repair-steps"><div><b>1</b><span><strong>Tell us about your device</strong><small>Share the model and the issue you are seeing.</small></span></div><div><b>2</b><span><strong>Get a clear estimate</strong><small>We will explain the repair and expected cost.</small></span></div><div><b>3</b><span><strong>Bring it in or arrange pickup</strong><small>Choose the option that works best for you.</small></span></div></div></div><div className="col-lg-6 offset-lg-1"><form className="repair-form" onSubmit={handleSubmit}>{submitted ? <div className="repair-success"><i className="bi bi-check2-circle"></i><h4>Repair request received!</h4><p>We will be in touch within one business day.</p><button type="button" onClick={() => setSubmitted(false)}>Submit another request</button></div> : <><div className="form-title"><h4>Request a repair</h4><p>Fields marked with * are required.</p></div><div className="row g-3"><div className="col-sm-6"><label>Your name *</label><input required placeholder="Alex Morgan" /></div><div className="col-sm-6"><label>Phone number *</label><input required type="tel" placeholder="+91 98765 43210" /></div><div className="col-12"><label>Device type *</label><select required defaultValue=""><option value="" disabled>Select your device</option><option>Laptop</option><option>Desktop PC</option><option>Monitor</option><option>Other accessory</option></select></div><div className="col-12"><label>What can we help with? *</label><textarea required rows="4" placeholder="Describe the problem with your device..."></textarea></div></div><button className="btn btn-primary-custom w-100 mt-4" type="submit">Send repair request <i className="bi bi-arrow-right ms-2"></i></button></>}</form></div></div></div></section>
    <section className="repair-guarantee"><div className="container"><div className="row g-4">{[["bi-search", "Free diagnosis", "We identify the issue before any work begins."], ["bi-cash-stack", "Transparent pricing", "No surprise costs — you approve every repair."], ["bi-award", "90-day warranty", "Confidence in every repair we complete."]].map(([icon, title, text]) => <div className="col-md-4" key={title}><div className="guarantee-item"><i className={`bi ${icon}`}></i><div><h6>{title}</h6><p>{text}</p></div></div></div>)}</div></div></section>
  </main><Footer /></>;
}

export default RepairServices;
