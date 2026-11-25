import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__left">
            <p className="about-hero__eyebrow">
              THE WORLD OF RISHORA
            </p>

            <h1 className="about-hero__title">
              Style is a way
              <br />
              to <em>express</em> yourself.
            </h1>

            <p className="about-hero__description">
              Where timeless elegance meets modern fashion.
              Discover thoughtfully selected styles designed
              to make you feel confident, comfortable, and beautiful.
            </p>

            <Link to="/shop" className="about-hero__link">
                DISCOVER OUR COLLECTION <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="about-hero__right">
            <div className="about-hero__art">
              <span className="about-hero__art-text">R.</span>
              <span className="about-hero__art-caption">
                TIMELESS BY DESIGN
              </span>
            </div>
            <p className="about-hero__side-note">
              ELEGANCE IN EVERY DETAIL — EST. RISHORA
            </p>
          </div>
        </div>
        <div className="about-hero__bottom">
          <span>EFFORTLESS STYLE</span>
          <span>TIMELESS ELEGANCE</span>
          <span>MADE FOR YOU</span>
        </div>
      </section>

      <div className="about-content">
        <section className="about-story">
          <div className="about-story__intro">
            <p className="about-story__label">
              01 — OUR STORY
            </p>
            <h2 className="about-story__title">
              Fashion that feels like <em>you.</em>
            </h2>
          </div>

          <div className="about-story__details">
            <span className="about-story__quote">“</span>
            <p className="about-story__text">
              RISHORA was created with a love for timeless
              fashion and effortless elegance. Our goal is
              to bring thoughtfully selected styles that
              make everyday dressing special.
            </p>
            <p className="about-story__signature">
              The RISHORA philosophy
            </p>
          </div>
        </section>

        <section className="about-values">
          <div className="about-values__heading">
            <p className="about-story__label">02 — WHAT WE BELIEVE</p>
            <h2>Our purpose, our promise.</h2>
          </div>

          <div className="about-values__grid">
            <article className="about-section about-section--mission">
              <span className="about-section__number">01</span>
              <span className="about-section__tag">WHAT WE DO</span>
              <h3 className="about-section__title">Our Mission</h3>
              <p className="about-section__text">
                To make elegant and versatile fashion accessible
                through carefully curated collections.
              </p>
              <span className="about-section__symbol" aria-hidden="true">✳</span>
            </article>

            <article className="about-section about-section--vision">
              <span className="about-section__number">02</span>
              <span className="about-section__tag">WHERE WE'RE GOING</span>
              <h3 className="about-section__title">Our Vision</h3>
              <p className="about-section__text">
                To inspire confidence and self-expression
                through fashion that goes beyond trends.
              </p>
              <span className="about-section__symbol" aria-hidden="true">✧</span>
            </article>
          </div>
        </section>

        <section className="about-why">
          <div className="about-why__top">
            <div>
              <p className="about-story__label">03 — THE DIFFERENCE</p>
              <h2 className="about-why__title">
                The little things
                <br />
                make a <em>big difference.</em>
              </h2>
            </div>
            <p className="about-why__description">
              We believe great style isn't about following
              every trend. It's about finding pieces that
              feel right, look beautiful, and stay with you.
            </p>
          </div>

          <ul className="about-why__list">
            <li>
              <span>01</span>
              <p>Timeless and versatile styles</p>
              <span aria-hidden="true">↗</span>
            </li>
            <li>
              <span>02</span>
              <p>Thoughtfully curated collections</p>
              <span aria-hidden="true">↗</span>
            </li>
            <li>
              <span>03</span>
              <p>Fashion for different occasions</p>
              <span aria-hidden="true">↗</span>
            </li>
            <li>
              <span>04</span>
              <p>A simple and enjoyable shopping experience</p>
              <span aria-hidden="true">↗</span>
            </li>
          </ul>
        </section>

        <section className="about-closing">
          <p>YOUR STYLE. YOUR STORY.</p>
          <h2>Be effortlessly <em>you.</em></h2>
          <Link to="/shop">EXPLORE RISHORA <span aria-hidden="true">↗</span></Link>
        </section>
      </div>
    </main>
  );
}

export default About;
