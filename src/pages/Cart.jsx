
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getValidCart } from "../utils/storage";
import getImagePath from "../utils/imagePath";
import { getShippingCost } from "../utils/shipping";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState(getValidCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function increaseQuantity(productId, size) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId && item.size === size
          ? { ...item, quantity: Math.min(10, item.quantity + 1) }
          : item
      )
    );
  }

  function decreaseQuantity(productId, size) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId &&
        item.size === size &&
        item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function removeFromCart(productId, size) {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => !(item.id === productId && item.size === size)
      )
    );
  }

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = getShippingCost(subtotal);
  const total = subtotal + shipping;
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <div className="cart-page__container">
        <div className="cart-page__heading">
          <p className="cart-page__eyebrow">
            Your Selections
          </p>

          <h1 className="cart-page__title">
            My Shopping Cart
          </h1>

          <p className="cart-page__subtitle">
            Review your selected pieces before checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="cart-page__empty">
            <h2 className="cart-page__empty-title">
              Your Cart is Empty
            </h2>

            <p className="cart-page__empty-text">
              Discover something beautiful for your wardrobe.
            </p>

            <Link
              to="/shop"
              className="cart-page__shop-button"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-page__layout">
            <div className="cart-page__items">
              {cart.map((item) => (
                <article
                  className="cart-item"
                  key={`${item.id}-${item.size}`}
                >
                  <div className="cart-item__image">
                    <img src={getImagePath(item.image)} alt={item.name} />
                  </div>

                  <div className="cart-item__details">
                    <h2 className="cart-item__name">
                      {item.name}
                    </h2>

                    <p className="cart-item__meta">
                      Size: {item.size}
                    </p>

                    <p className="cart-item__price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <div className="cart-item__bottom">
                      <div
                        className="cart-item__quantity"
                        role="group"
                        aria-label={`Quantity for ${item.name}, size ${item.size}`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id, item.size)
                          }
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}, size ${item.size}`}
                        >
                          −
                        </button>

                        <span aria-live="polite">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id, item.size)
                          }
                          aria-label={`Increase quantity of ${item.name}, size ${item.size}`}
                          disabled={item.quantity >= 10}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() =>
                          removeFromCart(item.id, item.size)
                        }
                        aria-label={`Remove ${item.name}, size ${item.size} from cart`}
                      >
                        Remove
                      </button>
                    </div>

                    <p className="cart-item__total">
                      Item Total: ₹
                      {(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2 className="cart-summary__title">
                Order Summary
              </h2>

              <div className="cart-summary__row">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="cart-summary__row">
                <span>Shipping</span>
                <span>
                  {shipping === 0
                    ? "Free"
                    : `₹${shipping.toLocaleString("en-IN")}`}
                </span>
              </div>

              <div className="cart-summary__total">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <Link
                to="/checkout"
                className="cart-summary__checkout"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/shop"
                className="cart-summary__continue"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
