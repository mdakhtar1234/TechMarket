function SearchBar({ value, onChange, placeholder = "Search laptops, brands, accessories..." }) {
  const clearSearch = () => onChange("");

  return (
    <div className="market-search" role="search">
      <i className="bi bi-search" aria-hidden="true"></i>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />
      <button
        type="button"
        aria-label="Clear search"
        className={value ? "search-clear visible" : "search-clear"}
        onClick={clearSearch}
      >
        <i className="bi bi-x-lg" aria-hidden="true"></i>
      </button>
    </div>
  );
}

export default SearchBar;
