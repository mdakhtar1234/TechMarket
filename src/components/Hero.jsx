import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">

      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">

            <span className="hero-badge">
              <i className="bi bi-stars me-2"></i>
              Premium Technology Marketplace
            </span>

            <h1 className="hero-title mt-4">
              Find Your
              <span> Perfect </span>
              Computer
            </h1>

            <p className="hero-description">
              Discover premium laptops, gaming PCs, desktops and
              accessories from trusted sellers at the best prices.
            </p>

            <div className="hero-buttons">

              <Link to="/products" className="btn btn-primary-custom btn-lg me-3">
                Explore Products
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>

              <Link to="/sell" className="btn btn-outline-light btn-lg">
                Sell Your Computer
              </Link>

            </div>

            <div className="hero-stats mt-5">

              <div>
                <h4>10K+</h4>
                <span>Products</span>
              </div>

              <div>
                <h4>5K+</h4>
                <span>Customers</span>
              </div>

              <div>
                <h4>500+</h4>
                <span>Trusted Sellers</span>
              </div>

            </div>

          </div>

          <div className="col-lg-6">

            <div className="hero-image-wrapper">

              <div className="hero-glow"></div>

              <img
                src="https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=80"
                alt="Premium Computer"
                className="hero-image"
              />

              <div className="floating-card">
                <i className="bi bi-shield-check"></i>

                <div>
                  <strong>Trusted Quality</strong>
                  <small>Verified Products</small>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default Hero;