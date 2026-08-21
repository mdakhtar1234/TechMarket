import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const sections = [
  ["1. Using TechMarket", "You may use TechMarket to browse devices, request repairs, sell eligible technology, and manage your account. Please provide accurate information and use the service only for lawful purposes."],
  ["2. Product listings and availability", "We work to keep product descriptions, specifications, prices, and availability accurate. Listings may change or be removed before an order is confirmed. Images are representative and minor cosmetic variation may be described in the device condition."],
  ["3. Orders and payments", "When you place an order, you agree to provide complete and accurate payment and delivery details. An order is accepted when we send confirmation. If we cannot fulfil an order, we will let you know and arrange an appropriate refund where payment has been collected."],
  ["4. Delivery and returns", "Delivery estimates and tracking details are provided after dispatch. Eligible purchases may be returned within the applicable 30-day return window, subject to the condition and return process shown with your order."],
  ["5. Repairs", "Repair quotes are based on the information and assessment available at the time. If further work or costs are needed, we will explain them before proceeding. Completed repair work is covered by the warranty communicated with your repair service."],
  ["6. Selling your device", "When submitting a device for sale, you confirm that you own it or are authorised to sell it, and that any personal data has been backed up and removed. Final offers may depend on an inspection of the device's condition and functionality."],
  ["7. Your account", "You are responsible for keeping your account credentials secure and for activity completed through your account. Tell us promptly if you believe your account has been accessed without permission."],
  ["8. Changes to these terms", "We may update these terms to reflect changes to our services or legal requirements. The latest version will always be posted here with its updated date. Continued use of TechMarket after an update means you accept the revised terms."],
];

function Terms() {
  return <><Navbar /><main className="legal-page">
    <section className="legal-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> Terms &amp; Conditions</div><span className="section-label">LEGAL INFORMATION</span><h1>Terms &amp; <span>Conditions</span></h1><p>These terms explain how TechMarket services work and the responsibilities we share when you use them.</p></div></section>
    <section className="legal-content"><div className="container"><div className="row g-5"><aside className="col-lg-3"><div className="legal-summary"><i className="bi bi-file-earmark-text"></i><strong>Terms of Service</strong><span>Last updated: 21 August 2026</span><a href="#contact">Questions about these terms? <i className="bi bi-arrow-down"></i></a></div></aside><div className="col-lg-8 offset-lg-1"><article className="legal-document"><p className="legal-intro">Welcome to TechMarket. By accessing or using our marketplace, you agree to these Terms &amp; Conditions. Please read them carefully before using our services.</p>{sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}<section id="contact" className="legal-contact"><i className="bi bi-question-circle"></i><div><h2>Questions about these terms?</h2><p>If anything is unclear, our support team is happy to help.</p><Link to="/contact">Contact support <i className="bi bi-arrow-right"></i></Link></div></section></article></div></div></div></section>
  </main><Footer /></>;
}

export default Terms;
