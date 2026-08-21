import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  { id: 1, name: "MacBook Air M2", brand: "Apple", category: "Laptop", processor: "Apple M2", ram: "8GB", storage: "256GB SSD", display: "13.6-inch Liquid Retina", condition: "Like New", price: 82999, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Dell Latitude 5420", brand: "Dell", category: "Laptop", processor: "Intel Core i5", ram: "16GB", storage: "512GB SSD", display: "14-inch Full HD", condition: "Refurbished", price: 45999, image: "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "HP Pavilion Gaming", brand: "HP", category: "Gaming laptop", processor: "AMD Ryzen 5", ram: "16GB", storage: "512GB SSD", display: "15.6-inch Full HD, 144Hz", condition: "Excellent", price: 62999, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "ThinkPad X1 Carbon", brand: "Lenovo", category: "Laptop", processor: "Intel Core i7", ram: "16GB", storage: "512GB SSD", display: "14-inch Full HD", condition: "Excellent", price: 71999, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "ASUS ROG Strix G15", brand: "ASUS", category: "Gaming laptop", processor: "AMD Ryzen 7", ram: "16GB", storage: "1TB SSD", display: "15.6-inch Full HD, 144Hz", condition: "Like New", price: 86999, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=80" },
];

const comparisonRows = [
  ["Brand", "brand"],
  ["Category", "category"],
  ["Processor", "processor"],
  ["Memory", "ram"],
  ["Storage", "storage"],
  ["Display", "display"],
  ["Condition", "condition"],
];

function Compare() {
  const [selectedIds, setSelectedIds] = useState([1, 2]);
  const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
  const availableProducts = products.filter((product) => !selectedIds.includes(product.id));

  const addProduct = (id) => setSelectedIds((current) => current.length < 3 ? [...current, Number(id)] : current);
  const removeProduct = (id) => setSelectedIds((current) => current.filter((productId) => productId !== id));

  return <><Navbar /><main className="compare-page">
    <section className="compare-hero"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i> Compare devices</div><span className="section-label">COMPARE DEVICES</span><h1>Choose with <span>confidence.</span></h1><p>Compare the details that matter side by side and find the device that fits your setup.</p></div></section>
    <section className="compare-content"><div className="container">
      <div className="compare-picker"><div><strong>Your comparison</strong><span>{selectedProducts.length} of 3 devices selected</span></div><div className="compare-add"><i className="bi bi-plus-lg"></i><select value="" onChange={(event) => event.target.value && addProduct(event.target.value)} disabled={!availableProducts.length || selectedProducts.length === 3} aria-label="Add a device to compare"><option value="">Add a device</option>{availableProducts.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></div></div>
      {selectedProducts.length ? <div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>Device</th>{selectedProducts.map((product) => <th key={product.id}><div className="compare-product-head"><button type="button" onClick={() => removeProduct(product.id)} aria-label={`Remove ${product.name} from comparison`}><i className="bi bi-x-lg"></i></button><img src={product.image} alt={product.name} /><small>{product.brand}</small><h2>{product.name}</h2><strong>₹{product.price.toLocaleString("en-IN")}</strong><Link to="/products">View product <i className="bi bi-arrow-right"></i></Link></div></th>)}</tr></thead><tbody>{comparisonRows.map(([label, key]) => <tr key={key}><th scope="row">{label}</th>{selectedProducts.map((product) => <td key={product.id}>{key === "condition" ? <span className="compare-condition">{product[key]}</span> : product[key]}</td>)}</tr>)}<tr className="compare-price-row"><th scope="row">Price</th>{selectedProducts.map((product) => <td key={product.id}><strong>₹{product.price.toLocaleString("en-IN")}</strong></td>)}</tr></tbody></table></div> : <div className="compare-empty"><i className="bi bi-columns-gap"></i><h2>Add devices to compare</h2><p>Select up to three products and we will place their specifications side by side.</p><div className="compare-empty-options">{products.slice(0, 3).map((product) => <button type="button" key={product.id} onClick={() => addProduct(product.id)}>{product.name}<i className="bi bi-plus"></i></button>)}</div></div>}
      <div className="compare-help"><i className="bi bi-lightbulb"></i><div><strong>Need help deciding?</strong><span>Compare the processor, memory, storage, condition, and price to choose the best fit for your needs.</span></div><Link to="/products">Browse all devices <i className="bi bi-arrow-right"></i></Link></div>
    </div></section>
  </main><Footer /></>;
}

export default Compare;
