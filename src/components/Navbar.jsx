
import { useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="navbar">
      <div className="navbar__container">

        <div className="navbar__main">

          <button
            className="navbar__menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <Link to="/" className="navbar__logo">
            RISHORA
          </Link>

          <nav className="navbar__links navbar__desktop-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="navbar__link"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              className="navbar__icon-button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              className="navbar__icon-link"
              aria-label="Wishlist"
            >
              <Heart size={19} strokeWidth={1.5} />
            </Link>

            <Link
              to="/cart"
              className="navbar__icon-link"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
            </Link>
          </div>

        </div>

        {searchOpen && (
          <div className="navbar__search">
            <input
              type="text"
              placeholder="Search your favourite styles..."
            />
          </div>
        )}

        {menuOpen && (
          <nav className="navbar__mobile-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className="navbar__link"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}

      </div>
    </header>
  );
}

export default Navbar;
