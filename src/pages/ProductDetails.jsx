
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart } from "lucide-react";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  });

  if (!product) {
    return (
      <main className="product-details__not-found">
        <h2>Product not found</h2>
        <Link to="/shop">Back to Shop</Link>
      </main>
    );
  }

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
  }

  const sizes = ["S", "M", "L", "XL"];

  function handleAddToCart() {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingItem = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === selectedSize
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        ...product,
        size: selectedSize,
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
              src={product.image}
              alt={product.name}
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
            >
              <Heart
                size={19}
                fill={isWishlisted ? "currentColor" : "none"}
              />
              {isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>

            <h3 className="product-details__section-title">
              Select Size
            </h3>

            <div className="product-details__sizes">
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

            <h3 className="product-details__section-title">
              Quantity
            </h3>

            <div className="product-details__quantity">
              <div className="product-details__quantity-control">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="product-details__cart-button"
              onClick={handleAddToCart}
              disabled={!selectedSize}
              type="button"
            >
              {selectedSize ? "Add to Cart" : "Select a Size"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
