import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image-wrapper">

        <span className="condition-badge">
          {product.condition}
        </span>

        <button className="wishlist-btn">
          <i className="bi bi-heart"></i>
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

          <Link to={`/products/${product.id}`} className="btn product-btn" aria-label={`View ${product.name}`}>
            <i className="bi bi-arrow-right"></i>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
