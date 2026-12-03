import products from "../data/products";
import WishlistButton from "./WishlistButton";
import { Link } from "react-router-dom";
import getImagePath from "../utils/imagePath";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );
  return (
    <section className="featured-products" aria-labelledby="featured-products-title">
      <div className="featured-products__container">
        <div className="featured-products__heading">
          <p className="featured-products__eyebrow">
            Curated For You
          </p>
          <h2 className="featured-products__title" id="featured-products-title">
            Our Featured Pieces
          </h2>
          <p className="featured-products__description">
            Discover timeless pieces that bring elegance
            to your everyday wardrobe.
          </p>
        </div>
        <div className="featured-products__grid">
          {featuredProducts.map((product) => (
            <div className="featured-product" key={product.id}>
              <div className="featured-product__image-wrap">
                <Link
                  to={`/product/${product.id}`}
                  aria-label={`View ${product.name} details`}
                >
                  <img
                    src={getImagePath(product.image)}
                    alt={product.name}
                    className="featured-product__image"
                  />
                </Link>
                <div className="featured-product__wishlist">
                  <WishlistButton productId={product.id} />
                </div>
              </div>
              <h3 className="featured-product__name">
                {product.name}
              </h3>
              <p className="featured-product__description">
                {product.description}
              </p>
              <p className="featured-product__price">
                <span className="sr-only">Price: </span>
                ₹{product.price.toLocaleString("en-IN")}
              </p>
              <Link
                to={`/product/${product.id}`}
                className="featured-product__link"
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
