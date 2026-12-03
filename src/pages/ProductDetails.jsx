
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart } from "lucide-react";
import products from "../data/products";
import getImagePath from "../utils/imagePath";
import { getValidCart, default as getStoredArray } from "../utils/storage";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="product-details__not-found">
        <h2>Product not found</h2>
        <Link to="/shop">Back to Shop</Link>
      </main>
    );
  }

  return <ProductDetailsContent key={product.id} product={product} />;
}

function ProductDetailsContent({ product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [wishlist, setWishlist] = useState(() =>
    getStoredArray("wishlist")
  );

  const isAccessory = product.category === "accessories";
  const sizes = ["S", "M", "L", "XL"];

  const cartSize = isAccessory ? "One Size" : selectedSize;
  const isWishlisted = wishlist.includes(product.id);

  function toggleWishlist() {
    let updatedWishlist;

    if (isWishlisted) {
      updatedWishlist = wishlist.filter(
        (item) => item !== product.id
      );
    } else {
      updatedWishlist = [...wishlist, product.id];
    }

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
    window.dispatchEvent(new Event("wishlistUpdated"));
  }

  function handleAddToCart() {
    const cart = getValidCart();

    const existingItem = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === cartSize
    );

    if (existingItem) {
      if (existingItem.quantity + quantity > 10) {
        alert("You can add a maximum of 10 units of this product per size.");
        return;
      }

      existingItem.quantity += quantity;
    } else {
      cart.push({
        ...product,
        size: cartSize,
        quantity,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
  }

  return (
    <main className="product-details">
      <div className="product-details__container">
        <Link to="/shop" className="product-details__back">
          ← Back to Shop
        </Link>

        <div className="product-details__layout">
          <div className="product-details__image-wrap">
            <img
              src={getImagePath(product.image)}
              alt={`${product.name} - RISHORA fashion collection`}
              className="product-details__image"
            />
          </div>

          <div className="product-details__info">
            <p className="product-details__eyebrow">
              RISHORA COLLECTION
            </p>

            <h1 className="product-details__title">
              {product.name}
            </h1>

            <p className="product-details__price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="product-details__description">
              {product.description}
            </p>

            <button
              className={`product-details__wishlist ${
                isWishlisted
                  ? "product-details__wishlist--active"
                  : ""
              }`}
              onClick={toggleWishlist}
              type="button"
              aria-pressed={isWishlisted}
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
            >
              <Heart
                size={19}
                fill={isWishlisted ? "currentColor" : "none"}
                aria-hidden="true"
              />
              {isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>

            {isAccessory ? (
              <h3 className="product-details__section-title">
                Size: One Size
              </h3>
            ) : (
              <>
                <h3 className="product-details__section-title">
                  Select Size
                </h3>

                <div
                  className="product-details__sizes"
                  role="group"
                  aria-label="Select product size"
                >
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`product-details__size ${
                        selectedSize === size
                          ? "product-details__size--selected"
                          : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </>
            )}

            <h3 className="product-details__section-title">
              Quantity
            </h3>

            <div className="product-details__quantity">
              <div
                className="product-details__quantity-control"
                role="group"
                aria-label="Select product quantity"
              >
                <button
                  type="button"
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                >
                  −
                </button>

                <span aria-live="polite">{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(Math.min(10, quantity + 1))
                  }
                  disabled={quantity >= 10}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="product-details__cart-button"
              onClick={handleAddToCart}
              disabled={!cartSize}
              type="button"
            >
              {cartSize ? "Add to Cart" : "Select a Size"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
