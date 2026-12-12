
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const OWNER_EMAIL = "rafatkousar2003@gmail.com";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <h2>NM DRY FRUITS</h2>
          <span>& MASALA MERCHANT</span>
          <p>
            Bringing you premium quality dry fruits, authentic spices
            and carefully selected products for your everyday needs.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Support</h3>
          <Link to="/login">My Account</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <MapPin size={17} />
            <span>India</span>
          </p>

          <p>
            <Mail size={17} />
            <a href={`mailto:${OWNER_EMAIL}`}>
              {OWNER_EMAIL}
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 NM Dry Fruits & Masala Merchant.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
