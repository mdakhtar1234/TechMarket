import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import ProductFilter from "../components/ProductFilter";

const products = [
  { id: 1, name: "MacBook Air M2", brand: "Apple", category: "Laptops", processor: "Apple M2", ram: "8GB RAM", price: 82999, condition: "Like New", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Dell Latitude 5420", brand: "Dell", category: "Laptops", processor: "Intel i5", ram: "16GB RAM", price: 45999, condition: "Refurbished", image: "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "HP Pavilion Gaming", brand: "HP", category: "Gaming", processor: "Ryzen 5", ram: "16GB RAM", price: 62999, condition: "Excellent", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "ThinkPad X1 Carbon", brand: "Lenovo", category: "Laptops", processor: "Intel i7", ram: "16GB RAM", price: 71999, condition: "Excellent", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "ASUS ROG Strix G15", brand: "ASUS", category: "Gaming", processor: "Ryzen 7", ram: "16GB RAM", price: 86999, condition: "Like New", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Dell OptiPlex 7090", brand: "Dell", category: "Desktop PCs", processor: "Intel i5", ram: "8GB RAM", price: 38999, condition: "Refurbished", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "MacBook Pro 14-inch", brand: "Apple", category: "Laptops", processor: "Apple M1 Pro", ram: "16GB RAM", price: 109999, condition: "Excellent", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "HP 24-inch Monitor", brand: "HP", category: "Accessories", processor: "Full HD", ram: "75Hz Display", price: 12499, condition: "Like New", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80" },
];
const defaultFilters = { category: "", brands: [], conditions: [], maxPrice: 150000 };

function Products() {
  const [filters, setFilters] = useState(defaultFilters);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filteredProducts = useMemo(() => products.filter((p) => !filters.category || p.category === filters.category).filter((p) => !filters.brands.length || filters.brands.includes(p.brand)).filter((p) => !filters.conditions.length || filters.conditions.includes(p.condition)).filter((p) => p.price <= filters.maxPrice).filter((p) => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [filters, search, sort]);

  return <><Navbar /><main className="marketplace-page">
    <section className="marketplace-hero"><div className="container"><div className="breadcrumbs"><span>Home</span><i className="bi bi-chevron-right"></i> Marketplace</div><div className="row align-items-end g-4"><div className="col-lg-7"><span className="section-label">THE MARKETPLACE</span><h1>Find your next <span>great device.</span></h1><p>Quality-checked computers and accessories from trusted sellers, all in one place.</p></div><div className="col-lg-5"><div className="market-trust"><i className="bi bi-patch-check-fill"></i><div><strong>Every device is verified</strong><span>30-day returns · Secure checkout</span></div></div></div></div></div></section>
    <section className="marketplace-content"><div className="container"><div className="market-search"><i className="bi bi-search"></i><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search laptops, brands, accessories..." /><button aria-label="Clear search" className={search ? "search-clear visible" : "search-clear"} onClick={() => setSearch("")}><i className="bi bi-x-lg"></i></button></div><div className="market-toolbar"><div><p>Browse our collection</p><h2>{filteredProducts.length} products <span>available</span></h2></div><div className="toolbar-actions"><button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}><i className="bi bi-sliders"></i> Filters</button><label className="sort-select">Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></label></div></div><div className="row g-4"><div className={`col-lg-3 ${filtersOpen ? "filters-visible" : ""}`}><ProductFilter filters={filters} onChange={setFilters} onClear={() => setFilters(defaultFilters)} /></div><div className="col-lg-9"><div className="row g-4">{filteredProducts.map((product) => <div className="col-sm-6 col-xl-4" key={product.id}><ProductCard product={product} /></div>)}{!filteredProducts.length && <div className="empty-products"><i className="bi bi-search-heart"></i><h4>No products found</h4><p>Try clearing a filter or using a different search term.</p><button onClick={() => { setFilters(defaultFilters); setSearch(""); }}>Reset results</button></div>}</div></div></div></div></section>
    <section className="market-assurance"><div className="container"><div className="row g-3">{[["bi-shield-check", "Verified quality", "Every device is thoroughly checked"], ["bi-truck", "Fast, safe delivery", "Across India, with tracking"], ["bi-arrow-counterclockwise", "Easy 30-day returns", "Changed your mind? No problem."]].map(([icon, title, text]) => <div className="col-md-4" key={title}><div className="assurance-item"><i className={`bi ${icon}`}></i><div><h6>{title}</h6><p>{text}</p></div></div></div>)}</div></div></section>
  </main><Footer /></>;
}
export default Products;
