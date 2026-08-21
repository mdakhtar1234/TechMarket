import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="footer">

      <div className="container">

        <div className="row g-5">

          <div className="col-lg-4">

            <h4 className="footer-logo">
              <i className="bi bi-pc-display me-2"></i>
              Tech<span>Market</span>
            </h4>

            <p>
              Your trusted marketplace for laptops, computers,
              gaming PCs, accessories and professional repair services.
            </p>

            <div className="social-icons">

              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="TechMarket on Facebook">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="TechMarket on Instagram">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="TechMarket on X">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="TechMarket on LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>

            </div>

          </div>

          <div className="col-6 col-lg-2">

            <h6>Marketplace</h6>

            <Link to="/products?category=laptops">Laptops</Link>
            <Link to="/products?category=desktops">Desktop PCs</Link>
            <Link to="/products?category=gaming">Gaming PCs</Link>
            <Link to="/products?category=accessories">Accessories</Link>

          </div>

          <div className="col-6 col-lg-2">

            <h6>Services</h6>

            <Link to="/repair">Repair</Link>
            <Link to="/sell">Sell Your PC</Link>
            <Link to="/compare">Compare</Link>
            <Link to="/contact">Support</Link>

          </div>

          <div className="col-lg-4">

            <h6>Newsletter</h6>

            <p>
              Subscribe to get the latest products and offers.
            </p>

            <form className="newsletter" onSubmit={subscribe}>

              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label="Email address for newsletter"
                required
              />

              <button type="submit" aria-label="Subscribe to newsletter">
                <i className="bi bi-arrow-right"></i>
              </button>

            </form>
            {subscribed && <small className="newsletter-success">You are on the list. Welcome in.</small>}

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <span>
            © 2026 TechMarket. All rights reserved.
          </span>

          <div>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
