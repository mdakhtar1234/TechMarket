import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import Services from "../components/Services";
import Footer from "../components/Footer";

function Home() {

  const categories = [
    {
      icon: "bi-laptop",
      title: "Laptops",
      count: "1,250+"
    },
    {
      icon: "bi-pc-display",
      title: "Desktop PCs",
      count: "850+"
    },
    {
      icon: "bi-controller",
      title: "Gaming",
      count: "620+"
    },
    {
      icon: "bi-mouse",
      title: "Accessories",
      count: "2,500+"
    }
  ];

  const products = [
    {
      name: "Dell Latitude 5420",
      brand: "Dell",
      processor: "Intel i5",
      ram: "16GB RAM",
      price: 45999,
      condition: "Refurbished",
      image:
        "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "HP Pavilion Gaming",
      brand: "HP",
      processor: "Ryzen 5",
      ram: "16GB RAM",
      price: 62999,
      condition: "Excellent",
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "MacBook Pro M2",
      brand: "Apple",
      processor: "Apple M2",
      ram: "16GB RAM",
      price: 99999,
      condition: "Like New",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "Lenovo ThinkPad",
      brand: "Lenovo",
      processor: "Intel i7",
      ram: "16GB RAM",
      price: 71999,
      condition: "Excellent",
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80"
    }
  ];

  return (
    <>
      <Navbar />

      <Hero />

      {/* Categories */}

      <section className="categories-section">

        <div className="container">

          <div className="section-heading">

            <span className="section-label">
              EXPLORE
            </span>

            <h2>
              Shop By <span>Category</span>
            </h2>

            <p>
              Find the right technology for your needs.
            </p>

          </div>

          <div className="row g-4 mt-3">

            {categories.map((category, index) => (

              <div
                className="col-6 col-lg-3"
                key={index}
              >

                <CategoryCard
                  icon={category.icon}
                  title={category.title}
                  count={category.count}
                />

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Featured Products */}

      <section className="products-section">

        <div className="container">

          <div className="d-flex justify-content-between align-items-end mb-4">

            <div className="section-heading mb-0">

              <span className="section-label">
                TRENDING NOW
              </span>

              <h2>
                Featured <span>Products</span>
              </h2>

            </div>

            <Link to="/products" className="view-all-btn">
              View All
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>

          </div>

          <div className="row g-4">

            {products.map((product, index) => (

              <div
                className="col-sm-6 col-lg-3"
                key={index}
              >

                <ProductCard product={product} />

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Gaming Banner */}

      <section className="gaming-section">

        <div className="container">

          <div className="gaming-banner">

            <div className="row align-items-center">

              <div className="col-lg-7">

                <span className="gaming-label">
                  GAMING COLLECTION
                </span>

                <h2>
                  Level Up Your
                  <span> Gaming Experience</span>
                </h2>

                <p>
                  Explore powerful gaming PCs, high-performance
                  laptops, graphics cards and gaming accessories.
                </p>

                <Link to="/products?category=gaming" className="btn btn-primary-custom">
                  Explore Gaming
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

              </div>

              <div className="col-lg-5 text-center">

                <img
                  src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80"
                  alt="Gaming Setup"
                  className="gaming-image"
                />

              </div>

            </div>

          </div>

        </div>

      </section>

      <Services />

      {/* CTA */}

      <section className="cta-section">

        <div className="container text-center">

          <span className="section-label">
            SELL YOUR DEVICE
          </span>

          <h2>
            Have an Old Computer?
            <span> Turn It Into Cash.</span>
          </h2>

          <p>
            Sell your used laptop or PC quickly and easily.
          </p>

          <Link to="/sell" className="btn btn-primary-custom btn-lg">
            Sell Your Computer
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>

        </div>

      </section>

      <Footer />

    </>
  );
}

export default Home;

