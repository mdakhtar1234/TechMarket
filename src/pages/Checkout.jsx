import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const cartItems = [
    {
        id: 1,
        name: "MacBook Air M2",
        variant: "Space Grey · 16GB",
        price: 82999,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
    },
    {
        id: 2,
        name: "ASUS ROG Strix G15",
        variant: "RTX 3060 · 144Hz",
        price: 86999,
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=80",
    },
];

const total = cartItems.reduce((sum, item) => sum + item.price, 0);
const shipping = 799;
const tax = Math.round(total * 0.08);
const grandTotal = total + shipping + tax;

function Checkout() {
    return (
        <>
            <Navbar />

            <main className="checkout-page">
                <section className="checkout-hero">
                    <div className="container">
                        <div className="breadcrumbs">
                            <span>Home</span>
                            <i className="bi bi-chevron-right"></i>
                            <span>Checkout</span>
                        </div>
                        <span className="section-label">SECURE PAYMENT</span>
                        <h1>
                            Complete your <span>order.</span>
                        </h1>
                        <p>
                            Review your products, confirm your details, and complete your purchase with confidence.
                        </p>
                    </div>
                </section>

                <section className="checkout-content">
                    <div className="container">
                        <div className="checkout-layout">
                            <div className="checkout-main">
                                <div className="checkout-card checkout-section">
                                    <div className="checkout-section-header">
                                        <h3>Delivery details</h3>
                                        <span className="checkout-compact">Step 1 of 2</span>
                                    </div>

                                    <div className="checkout-form-grid">
                                        <div className="checkout-field">
                                            <label htmlFor="firstName">First name</label>
                                            <input className="checkout-input" id="firstName" defaultValue="Arjun" />
                                        </div>

                                        <div className="checkout-field">
                                            <label htmlFor="lastName">Last name</label>
                                            <input className="checkout-input" id="lastName" defaultValue="Mehta" />
                                        </div>

                                        <div className="checkout-field full">
                                            <label htmlFor="email">Email address</label>
                                            <input className="checkout-input" id="email" type="email" defaultValue="arjun.mehta@example.com" />
                                        </div>

                                        <div className="checkout-field full">
                                            <label htmlFor="address">Street address</label>
                                            <input className="checkout-input" id="address" defaultValue="12 Garden Avenue, Sector 18" />
                                        </div>

                                        <div className="checkout-field">
                                            <label htmlFor="city">City</label>
                                            <input className="checkout-input" id="city" defaultValue="Bengaluru" />
                                        </div>

                                        <div className="checkout-field">
                                            <label htmlFor="state">State</label>
                                            <input className="checkout-input" id="state" defaultValue="Karnataka" />
                                        </div>

                                        <div className="checkout-field">
                                            <label htmlFor="zip">ZIP code</label>
                                            <input className="checkout-input" id="zip" defaultValue="560102" />
                                        </div>

                                        <div className="checkout-field">
                                            <label htmlFor="country">Country</label>
                                            <select className="checkout-input select" id="country" defaultValue="India">
                                                <option>India</option>
                                                <option>United States</option>
                                                <option>United Kingdom</option>
                                                <option>Canada</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="checkout-card checkout-section">
                                    <div className="checkout-section-header">
                                        <h3>Payment method</h3>
                                        <span className="checkout-compact">Secure checkout</span>
                                    </div>

                                    <div className="checkout-payment-choice">
                                        <label className="checkout-payment-option">
                                            <input type="radio" name="payment" defaultChecked />
                                            <span>Credit / Debit card</span>
                                        </label>
                                        <label className="checkout-payment-option">
                                            <input type="radio" name="payment" />
                                            <span>UPI</span>
                                        </label>
                                        <label className="checkout-payment-option">
                                            <input type="radio" name="payment" />
                                            <span>Net banking</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="checkout-card checkout-section">
                                    <div className="checkout-section-header">
                                        <h3>Order notes</h3>
                                        <span className="checkout-compact">Optional</span>
                                    </div>

                                    <div className="checkout-field full">
                                        <textarea
                                            className="checkout-textarea"
                                            placeholder="Add delivery instructions or a note for the seller..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <aside className="checkout-summary">
                                <div className="checkout-summary-card">
                                    <h3>Order summary</h3>

                                    {cartItems.map((item) => (
                                        <div className="checkout-item" key={item.id}>
                                            <img src={item.image} alt={item.name} />
                                            <div>
                                                <strong>{item.name}</strong>
                                                <span>{item.variant}</span>
                                                <em>Free delivery</em>
                                            </div>
                                            <b>₹{item.price.toLocaleString("en-IN")}</b>
                                        </div>
                                    ))}

                                    <div className="checkout-totals">
                                        <div className="checkout-totals-row">
                                            <span>Subtotal</span>
                                            <strong>₹{total.toLocaleString("en-IN")}</strong>
                                        </div>
                                        <div className="checkout-totals-row">
                                            <span>Shipping</span>
                                            <strong>₹{shipping.toLocaleString("en-IN")}</strong>
                                        </div>
                                        <div className="checkout-totals-row">
                                            <span>Tax</span>
                                            <strong>₹{tax.toLocaleString("en-IN")}</strong>
                                        </div>
                                        <div className="checkout-total">
                                            <span>Total</span>
                                            <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                                        </div>
                                    </div>

                                    <div className="checkout-trust">
                                        <i className="bi bi-shield-check"></i>
                                        <span>Protected by secure checkout and 30-day return support.</span>
                                    </div>

                                    <div className="checkout-actions">
                                        <Link to="/products">Back to cart</Link>
                                        <Link to="/payment" className="btn btn-primary-custom">
                                            Place order
                                        </Link>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Checkout;
