import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <section className="products-page">
        <div className="container">
          <div className="section-heading">
            <span>OUR HERITAGE & PROMISE</span>
            <h2>About NM Dry Fruits & Masala Merchant</h2>
            <p>
              Bringing authentic Indian spices, handpicked dry fruits, nuts, and
              natural seeds directly to your kitchen with uncompromised quality.
            </p>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #D8E3D5",
              borderRadius: "14px",
              padding: "32px",
              marginBottom: "36px",
              boxShadow: "0 6px 22px rgba(23, 61, 43, 0.08)",
              lineHeight: 1.8,
              color: "#24352A",
            }}
          >
            <h3 style={{ color: "#173D2B", marginTop: 0, fontSize: "22px" }}>
              Quality You Can Taste in Every Bite
            </h3>
            <p style={{ color: "#4E6152", marginBottom: "16px" }}>
              At <strong>NM Dry Fruits & Masala Merchant</strong>, every product is
              carefully sourced, cleaned, and packed to preserve natural aroma, rich
              taste, and nutrition. Whether it is Kashmiri Red Chilli Powder, vibrant
              Turmeric, aromatic Garam Masala, or fresh almonds, cashews, and seeds,
              we focus on purity and freshness in every pack.
            </p>
            <p style={{ color: "#4E6152", marginBottom: "22px" }}>
              We believe everyday cooking and healthy snacking deserve honest
              ingredients, fair pricing, and dependable delivery.
            </p>
            <Link
              to="/products"
              className="shop-btn"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                borderRadius: "7px",
                textDecoration: "none",
                fontWeight: "700",
              }}
            >
              Explore Our Products →
            </Link>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">✦</div>
              <h3>Carefully Sourced</h3>
              <p>Selected grades of dry fruits, nuts, seeds, and whole spices.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">♡</div>
              <h3>Hygienic Packing</h3>
              <p>Packed fresh to lock in natural flavour, colour, and aroma.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">❖</div>
              <h3>Honest Pricing</h3>
              <p>Transparent pack sizes and fair prices across all categories.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">⌂</div>
              <h3>Secure Checkout</h3>
              <p>Fast online ordering powered by verified Razorpay payments.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
