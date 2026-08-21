import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const values = [
  ["bi-patch-check", "Quality without guesswork", "Every listed device is checked so you can shop with confidence."],
  ["bi-shield-check", "People-first support", "Clear advice, honest pricing, and help when you need it."],
  ["bi-arrow-repeat", "A smarter second life", "We help great technology stay useful for longer."],
];

const milestones = [
  ["2021", "TechMarket begins", "A small team started matching people with dependable pre-owned computers."],
  ["2023", "Repair services launch", "We added expert repairs to help customers get more from the devices they own."],
  ["Today", "Growing with our community", "We continue to make trustworthy technology easier to buy, sell, and maintain."],
];

function About() {
  return (
    <>
      <Navbar />
      <main className="about-page">
        <section className="about-hero">
          <div className="container">
            <div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> About us</div>
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="section-label">ABOUT TECHMARKET</span>
                <h1>Technology should feel <span>within reach.</span></h1>
                <p>We make buying, selling, and caring for computers straightforward—so everyone can find technology that keeps up with their life.</p>
                <Link className="btn btn-primary-custom" to="/products">Explore the marketplace <i className="bi bi-arrow-right ms-2"></i></Link>
              </div>
              <div className="col-lg-5">
                <div className="about-hero-card">
                  <i className="bi bi-pc-display"></i>
                  <strong>Technology, made personal.</strong>
                  <span>Trusted devices. Helpful people. Better choices.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-story">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-5"><div className="about-story-visual"><i className="bi bi-cpu"></i><div><strong>Built for what matters</strong><span>Work, play, creativity, and connection.</span></div></div></div>
              <div className="col-lg-6 offset-lg-1">
                <span className="section-label">OUR STORY</span>
                <h2>A better way to find the right device.</h2>
                <p>Choosing technology can be overwhelming. TechMarket was created to remove the uncertainty with a curated marketplace, transparent device information, and support from people who understand what you need.</p>
                <p>Whether you are upgrading a home setup, buying your first laptop, or giving a reliable device its next chapter, we are here to make the journey simple.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-values">
          <div className="container"><div className="about-section-heading"><span className="section-label">WHAT GUIDES US</span><h2>Confidence in every choice.</h2><p>Our marketplace is built around the things that matter most to customers.</p></div><div className="row g-4">{values.map(([icon, title, text]) => <div className="col-md-4" key={title}><article className="about-value-card"><i className={`bi ${icon}`}></i><h3>{title}</h3><p>{text}</p></article></div>)}</div></div>
        </section>

        <section className="about-journey">
          <div className="container"><div className="about-section-heading"><span className="section-label">OUR JOURNEY</span><h2>Growing with purpose.</h2></div><div className="row g-4">{milestones.map(([year, title, text]) => <div className="col-md-4" key={year}><div className="about-milestone"><span>{year}</span><h3>{title}</h3><p>{text}</p></div></div>)}</div></div>
        </section>

        <section className="about-cta"><div className="container"><div><span className="section-label">FIND YOUR FIT</span><h2>Ready for your next great device?</h2><p>Browse quality-checked technology selected for every kind of setup.</p></div><Link to="/products" className="btn btn-primary-custom">Shop now <i className="bi bi-arrow-right ms-2"></i></Link></div></section>
      </main>
      <Footer />
    </>
  );
}

export default About;
