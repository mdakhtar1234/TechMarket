import { Link } from "react-router-dom";

function CategoryCard({ icon, title, count }) {
  const categoryPath = title === "Laptops" ? "laptops" : title === "Desktop PCs" ? "desktops" : title.toLowerCase();

  return (
    <Link to={`/products?category=${categoryPath}`} className="category-card">

      <div className="category-icon">
        <i className={`bi ${icon}`}></i>
      </div>

      <h5>{title}</h5>

      <p>{count} Products</p>

      <i className="bi bi-arrow-up-right category-arrow"></i>

    </Link>
  );
}

export default CategoryCard;