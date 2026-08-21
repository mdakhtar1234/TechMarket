import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-pc-display me-2"></i>
          Tech<span>Market</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/products">
                Marketplace
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/categories">
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/repair">
                Repair
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/sell">
                Sell Your PC
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`} to="/about">
                About
              </NavLink>
            </li>

          </ul>

          <div className="d-flex align-items-center gap-3">

            <NavLink to="/wishlist" className={({ isActive }) => `nav-icon ${isActive ? "active" : ""}`}>
              <i className="bi bi-heart"></i>
            </NavLink>

            <NavLink to="/cart" aria-label="Shopping cart" className={({ isActive }) => `nav-icon ${isActive ? "active" : ""}`}>
              <i className="bi bi-bag"></i>
            </NavLink>

            <NavLink to="/login" className={({ isActive }) => `nav-icon ${isActive ? "active" : ""}`}>
              <i className="bi bi-person"></i>
            </NavLink>

            <Link to="/products" className="btn btn-primary-custom">
              Shop Now
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
