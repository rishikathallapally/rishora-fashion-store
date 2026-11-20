
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <h2>RISHORA</h2>

          <p className="footer__description">
            Discover timeless fashion and effortless elegance.
            Style that speaks for you.
          </p>

          <div className="footer__socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
            >
              YouTube
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Customer Service</h3>
          <ul className="footer__links">
            <li><Link to="/wishlist">My Wishlist</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/contact">Help & Support</Link></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h3 className="footer__heading">Get In Touch</h3>
          <p>support@rishora.com</p>
          <p>Monday – Saturday</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} RISHORA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
