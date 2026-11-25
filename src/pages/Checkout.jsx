
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [cart] = useState(() => {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.pincode.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    const order = {
      id: Date.now(),
      customer: formData,
      items: cart,
      total,
      date: new Date().toLocaleDateString("en-IN"),
    };

    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    const previousOrders = Array.isArray(savedOrders)
      ? savedOrders
    : [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, order])
    );

    localStorage.removeItem("cart");

    alert("Your order has been placed successfully!");
    navigate("/");
  }

  return (
    <main className="checkout-page">
      <div className="checkout-page__container">
        <div className="checkout-page__heading">
          <p className="checkout-page__eyebrow">
            Almost Yours
          </p>

          <h1 className="checkout-page__title">
            Checkout
          </h1>

          <p className="checkout-page__subtitle">
            Complete your details to place your order.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="checkout-page__empty">
            <h2>Your Cart is Empty</h2>
            <Link to="/shop">Explore Our Collection</Link>
          </div>
        ) : (
          <div className="checkout-page__layout">
            <form
              className="checkout-form"
              onSubmit={handleSubmit}
            >
              <h2 className="checkout-form__title">
                Delivery Information
              </h2>

              <div className="checkout-form__grid">
                <div className="checkout-form__field checkout-form__field--full">
                  <label className="checkout-form__label" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    className="checkout-form__input"
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    className="checkout-form__input"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    className="checkout-form__input"
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form__field checkout-form__field--full">
                  <label className="checkout-form__label" htmlFor="address">
                    Delivery Address
                  </label>
                  <textarea
                    className="checkout-form__textarea"
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    placeholder="Enter your complete delivery address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="city">
                    City
                  </label>
                  <input
                    className="checkout-form__input"
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="pincode">
                    PIN Code
                  </label>
                  <input
                    className="checkout-form__input"
                    id="pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    placeholder="6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="checkout-form__error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="checkout-page__place-order"
                type="submit"
              >
                Place Order
              </button>

              <Link to="/cart" className="checkout-page__back">
                ← Back to Cart
              </Link>
            </form>

            <aside className="checkout-summary"
                  aria-labelledby="checkout-summary-title"
            >
              
              <h2
                className="checkout-summary__title"
                id="checkout-summary-title"
              >
                Order Summary
            </h2>

              <div className="checkout-summary__items">
                {cart.map((item) => (
                  <div
                    className="checkout-summary__item"
                    key={`${item.id}-${item.size}`}
                  >
                    <div>
                      <p className="checkout-summary__item-name">
                        {item.name}
                      </p>
                      <p className="checkout-summary__item-meta">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="checkout-summary__item-price">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="checkout-summary__total">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Checkout;
