function ProductFilter({ filters, onChange, onClear }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  const toggle = (key, value, checked) => update(key, checked ? [...filters[key], value] : filters[key].filter((item) => item !== value));

  return <aside className="product-filter">
    <div className="filter-heading"><div><p>REFINE RESULTS</p><h5>Filters</h5></div><button onClick={onClear} type="button">Clear all</button></div>
    <div className="filter-group"><h6>Category</h6>{["Laptops", "Desktop PCs", "Gaming", "Accessories"].map((category) => <label className="filter-option" key={category}><input type="radio" name="category" checked={filters.category === category} onChange={() => update("category", category)} /><span>{category}</span></label>)}</div>
    <div className="filter-group"><h6>Brand</h6>{["Apple", "Dell", "HP", "Lenovo", "ASUS"].map((brand) => <label className="filter-option" key={brand}><input type="checkbox" checked={filters.brands.includes(brand)} onChange={(event) => toggle("brands", brand, event.target.checked)} /><span>{brand}</span></label>)}</div>
    <div className="filter-group"><h6>Condition</h6>{["Like New", "Excellent", "Refurbished"].map((condition) => <label className="filter-option" key={condition}><input type="checkbox" checked={filters.conditions.includes(condition)} onChange={(event) => toggle("conditions", condition, event.target.checked)} /><span>{condition}</span></label>)}</div>
    <div className="filter-group filter-price"><h6>Price range</h6><div className="price-labels"><span>₹25,000</span><span>₹1,50,000+</span></div><input type="range" min="25000" max="150000" step="5000" value={filters.maxPrice} onChange={(event) => update("maxPrice", Number(event.target.value))} /><strong>Up to ₹{filters.maxPrice.toLocaleString("en-IN")}</strong></div>
  </aside>;
}

export default ProductFilter;
