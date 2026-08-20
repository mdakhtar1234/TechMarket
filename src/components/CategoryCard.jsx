function CategoryCard({ icon, title, count }) {
  return (
    <div className="category-card">

      <div className="category-icon">
        <i className={`bi ${icon}`}></i>
      </div>

      <h5>{title}</h5>

      <p>{count} Products</p>

      <i className="bi bi-arrow-up-right category-arrow"></i>

    </div>
  );
}

export default CategoryCard;