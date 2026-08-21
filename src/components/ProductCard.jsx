import { Link } from "react-router-dom";
import { useState } from "react";

function ProductCard({ product }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="product-card">

      <div className="product-image-wrapper">

        <span className="condition-badge">
          {product.condition}
        </span>

        <button className={`wishlist-btn ${saved ? "saved" : ""}`} type="button" aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`} aria-pressed={saved} onClick={() => setSaved((current) => !current)}>
          <i className={`bi ${saved ? "bi-heart-fill" : "bi-heart"}`}></i>
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

      </div>

      <div className="product-content">

        <small className="product-brand">
          {product.brand}
        </small>

        <h5>{product.name}</h5>

        <div className="product-specs">

          <span>
            <i className="bi bi-cpu"></i>
            {product.processor}
          </span>

          <span>
            <i className="bi bi-memory"></i>
            {product.ram}
          </span>

        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">

          <div>
            <small className="text-muted">Starting from</small>
            <h5 className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </h5>
          </div>

          <Link to={`/products/${product.id || encodeURIComponent(product.name.toLowerCase().replaceAll(" ", "-"))}`} className="btn product-btn" aria-label={`View ${product.name}`}>
            <i className="bi bi-arrow-right"></i>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
