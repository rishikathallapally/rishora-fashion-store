import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import getImagePath from "../utils/imagePath";
import getStoredArray from "../utils/storage";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState(() =>
    getStoredArray("wishlist")
  );

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  function removeFromWishlist(productId) {
    const updatedWishlist = wishlist.filter(
      (id) => id !== productId
    );

    setWishlist(updatedWishlist);
    window.dispatchEvent(new Event("wishlistUpdated"));
  }

  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <main className="wishlist-page">
      <div className="wishlist-page__container">
        <div className="wishlist-page__heading">
          <p className="wishlist-page__eyebrow">
            Your Personal Collection
          </p>

          <h1 className="wishlist-page__title">
            My Wishlist
          </h1>

          <p className="wishlist-page__subtitle">
            Your favourite pieces, saved in one place.
          </p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="wishlist-page__empty">
            <h2 className="wishlist-page__empty-title">
              Your Wishlist is Empty
            </h2>

            <p className="wishlist-page__empty-text">
              You haven't saved any favourite pieces yet.
            </p>

            <Link
              to="/shop"
              className="wishlist-page__shop-button"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            <p
              className="wishlist-page__count"
              aria-live="polite"
            >
              Total Wishlist Items: {wishlistProducts.length}
            </p>

            <div className="wishlist-page__grid">
              {wishlistProducts.map((product) => (
                <article className="wishlist-card" key={product.id}>
                  <div className="wishlist-card__image">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={getImagePath(product.image)}
                        alt={product.name}
                      />
                    </Link>
                  </div>

                  <h2 className="wishlist-card__name">
                    {product.name}
                  </h2>

                  <p className="wishlist-card__price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <div className="wishlist-card__actions">
                    <Link
                      to={`/product/${product.id}`}
                      className="wishlist-card__view"
                    >
                      View Product
                    </Link>

                    <button
                      type="button"
                      className="wishlist-card__remove"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Wishlist;
