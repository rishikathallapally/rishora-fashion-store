
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import getStoredArray, { getValidCart } from "../utils/storage";
import { getShippingCost } from "../utils/shipping";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [cart] = useState(getValidCart);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = getShippingCost(subtotal);
  const total = subtotal + shipping;

  function handleChange(e) {
  const { name, value } = e.target;

  setFormData((previousData) => ({
    ...previousData,
    [name]: value,
  }));

  setErrors((previousErrors) => {
    const updatedErrors = { ...previousErrors };
    delete updatedErrors[name];
    return updatedErrors;
  });

  setFormError("");
}

function handleSubmit(e) {
  e.preventDefault();

  const validationErrors = {};

  if (!formData.name.trim()) {
    validationErrors.name = "Please enter your full name.";
  }

  if (!formData.email.trim()) {
    validationErrors.email = "Please enter your email address.";
  } else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
    validationErrors.email = "Please enter a valid email address.";
  }

  if (!formData.phone.trim()) {
    validationErrors.phone = "Please enter your phone number.";
  } else if (!/^\d{10}$/.test(formData.phone.trim())) {
    validationErrors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (!formData.address.trim()) {
    validationErrors.address = "Please enter your delivery address.";
  }

  if (!formData.city.trim()) {
    validationErrors.city = "Please enter your city.";
  }

  if (!formData.pincode.trim()) {
    validationErrors.pincode = "Please enter your PIN code.";
  } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
    validationErrors.pincode = "Please enter a valid 6-digit PIN code.";
  }

  if (cart.length === 0) {
    setFormError("Your cart is empty.");
    setErrors({});
    return;
  }

  setFormError("");
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    return;
  }

  const order = {
    id: Date.now(),
    customer: formData,
    items: cart,
    subtotal,
    shipping,
    total,
    date: new Date().toLocaleDateString("en-IN"),
  };

  const previousOrders = getStoredArray("orders");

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
              noValidate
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
                    className={`checkout-form__input ${errors.name ? "checkout-form__input--error" : ""}`}
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    required
                  />

                  {errors.name && (
                    <p className="checkout-form__error" id="name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    className={`checkout-form__input ${errors.email ? "checkout-form__input--error" : ""}`}
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    required
                  />

                  {errors.email && (
                    <p className="checkout-form__error" id="email-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    className={`checkout-form__input ${errors.phone ? "checkout-form__input--error" : ""}`}
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    required
                  />

                  {errors.phone && (
                    <p className="checkout-form__error" id="phone-error">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="checkout-form__field checkout-form__field--full">
                  <label className="checkout-form__label" htmlFor="address">
                    Delivery Address
                  </label>
                  <textarea
                    className={`checkout-form__textarea ${errors.address ? "checkout-form__textarea--error" : ""}`}
                    id="address"
                    name="address"
                    autoComplete="street-address"
                    placeholder="Enter your complete delivery address"
                    value={formData.address}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? "address-error" : undefined}
                    required
                  />

                  {errors.address && (
                    <p className="checkout-form__error" id="address-error">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="city">
                    City
                  </label>
                  <input
                    className={`checkout-form__input ${errors.city ? "checkout-form__input--error" : ""}`}
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "city-error" : undefined}
                    required
                  />

                  {errors.city && (
                    <p className="checkout-form__error" id="city-error">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="checkout-form__field">
                  <label className="checkout-form__label" htmlFor="pincode">
                    PIN Code
                  </label>
                  <input
                    className={`checkout-form__input ${errors.pincode ? "checkout-form__input--error" : ""}`}
                    id="pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    placeholder="6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.pincode)}
                    aria-describedby={errors.pincode ? "pincode-error" : undefined}
                    required
                  />

                  {errors.pincode && (
                    <p className="checkout-form__error" id="pincode-error">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>

              {formError && (
                <p className="checkout-form__error" role="alert">
                  {formError}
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

              <div className="checkout-summary__row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="checkout-summary__row">
                <span>Shipping</span>
                <span>
                  {shipping === 0
                    ? "Free"
                    : `₹${shipping.toLocaleString("en-IN")}`}
                </span>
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
