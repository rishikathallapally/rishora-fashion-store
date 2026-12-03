import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import getImagePath from "../utils/imagePath";
import "./FeaturedCollections.css";

const collections = [
  {
    id: 1,
    name: "Women's Wear",
    subtitle: "Elegance in every detail",
    category: "women",
    image: "images/collection-women.jpg",
  },
  {
    id: 2,
    name: "Men's Wear",
    subtitle: "Style beyond trends",
    category: "men",
    image: "images/collection-men.jpg",
  },
  {
    id: 3,
    name: "Accessories",
    subtitle: "The perfect finishing touch",
    category: "accessories",
    image: "images/collection-accessories.jpg",
  },
];

function FeaturedCollections() {
  return (
    <section className="featured-collections" aria-labelledby="featured-collections-title">
      <div className="featured-collections__container">
        <div className="featured-collections__heading">
          <p className="featured-collections__eyebrow">
            Explore Our World
          </p>
          <h2 className="featured-collections__title" id="featured-collections-title">
            Discover Your Style
          </h2>
          <p className="featured-collections__description">
            Thoughtfully curated collections for every style,
            every occasion and every moment.
          </p>
        </div>
        <div className="featured-collections__grid">
          {collections.map((collection) => (
            <Link
              to={`/shop?category=${collection.category}`}
              key={collection.id}
              className="collection-card"
            >
              <div className="collection-card__image-wrap">
                <img
                  src={getImagePath(collection.image)}
                  alt={collection.name}
                  className={`collection-card__image collection-card__image--${collection.category}`}
                />
                <div className="collection-card__overlay"></div>
                <div className="collection-card__content">
                  <p className="collection-card__label">
                    RISHORA COLLECTION
                  </p>
                  <div className="collection-card__bottom">
                    <div>
                      <h3 className="collection-card__name">
                        {collection.name}
                      </h3>
                      <p className="collection-card__subtitle">
                        {collection.subtitle}
                      </p>
                    </div>
                    <span className="collection-card__arrow">
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCollections;
