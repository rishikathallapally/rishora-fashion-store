
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found__eyebrow">RISHORA — 404</p>

      <h1 className="not-found__title">Page not found.</h1>

      <p className="not-found__description">
        The page you're looking for doesn't exist or may
        have been moved.
      </p>

        <Link
          to="/"
          className="not-found__link"
          aria-label="Return to the RISHORA homepage"
        >
          RETURN TO HOMEPAGE
        </Link>
    </main>
  );
}

export default NotFound;
