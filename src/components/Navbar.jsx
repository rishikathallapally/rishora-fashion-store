
import { useEffect, useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Order History", href: "/orders" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    if (!menuOpen && !searchOpen) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, searchOpen]);

  function handleSearch(event) {
    event.preventDefault();

    navigate(
      `/shop?search=${encodeURIComponent(searchTerm.trim())}`
    );

    setSearchOpen(false);
    setSearchTerm("");
  }

  return (
    <header className="navbar">
      <div className="navbar__container">
        <div className="navbar__main">
          <button
            className="navbar__menu-button"
            onClick={() => {
              setMenuOpen((previous) => !previous);
              setSearchOpen(false);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            {menuOpen ? (
              <X size={23} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>

          <Link to="/" className="navbar__logo">
            RISHORA
          </Link>

          <nav
            className="navbar__links navbar__desktop-links"
            aria-label="Main navigation"
          >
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
              onClick={() => {
                setSearchOpen((previous) => !previous);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="navbar-search"
              type="button"
            >
              <Search size={19} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              className="navbar__icon-link"
              aria-label="Wishlist"
            >
              <Heart size={19} strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <Link
              to="/cart"
              className="navbar__icon-link"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={19} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form
            id="navbar-search"
            className="navbar__search"
            role="search"
            onSubmit={handleSearch}
          >
            <input
              type="search"
              placeholder="Search your favourite styles..."
              aria-label="Search products"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </form>
        )}

        {menuOpen && (
          <nav
            className="navbar__mobile-links"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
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
