import { Link } from "react-router-dom";

function Footer() {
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

              <a href="#">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a href="#">
                <i className="bi bi-linkedin"></i>
              </a>

            </div>

          </div>

          <div className="col-6 col-lg-2">

            <h6>Marketplace</h6>

            <a href="#">Laptops</a>
            <a href="#">Desktop PCs</a>
            <a href="#">Gaming PCs</a>
            <a href="#">Accessories</a>

          </div>

          <div className="col-6 col-lg-2">

            <h6>Services</h6>

            <a href="#">Repair</a>
            <a href="#">Sell Your PC</a>
            <a href="#">Compare</a>
            <a href="#">Support</a>

          </div>

          <div className="col-lg-4">

            <h6>Newsletter</h6>

            <p>
              Subscribe to get the latest products and offers.
            </p>

            <div className="newsletter">

              <input
                type="email"
                placeholder="Your email address"
              />

              <button>
                <i className="bi bi-arrow-right"></i>
              </button>

            </div>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <span>
            © 2026 TechMarket. All rights reserved.
          </span>

          <div>
            <a href="#">Privacy Policy</a>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
