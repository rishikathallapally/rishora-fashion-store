
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import getImagePath from "../utils/imagePath";
import "./Hero.css";

function Hero() {
  const heroImage = getImagePath("images/hero-fashion.jpg");
  return (
    <section
      className="hero"
      style={{ "--hero-mobile-image": `url("${heroImage}")` }}
    >
      <div className="hero__content">
        <p className="hero__eyebrow">
          Discover Your Style
        </p>
        <h1 className="hero__title">
          Elegance That
          <br/>
          Speaks for You
        </h1>
        <p className="hero__description">
          Explore timeless fashion pieces designed
          to make every moment special. Discover
          styles that celebrate your individuality.
        </p>
        <Link to="/shop" className="hero__button">
          Shop Collection
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <p className="hero__tagline">
          Timeless Style · Effortless Elegance
        </p>
      </div>
      <div className="hero__image-wrap">
        <img
          src={heroImage}
          alt="Model wearing an elegant beige outfit"
          className="hero__image"
        />
      </div>
    </section>
  );
}

export default Hero;
