
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>STYLE<span>HUB</span></h2>
          <p>
            Discover your style with our latest
            collection. Quality products for
            everyday living.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@styleshub.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Styles Store.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;