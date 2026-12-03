import { Link } from "react-router-dom";
import getImagePath from "../utils/imagePath";
import "./OrderHistory.css";

function OrderHistory() {
  const orders = (() => {
  try {
    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    return Array.isArray(savedOrders)
      ? savedOrders.filter(
        (order) =>
          order &&
          typeof order === "object" &&
          order.id !== undefined &&
          Array.isArray(order.items)
        )
      : [];
  } catch {
    return [];
  }
})();

  const sortedOrders = [...orders].sort(
    (a, b) => Number(b.id) - Number(a.id)
  );

  function formatPrice(price) {
    return Number(price || 0).toLocaleString("en-IN");
  }

  return (
    <main className="order-history">
      <div className="order-history__container">
        <header className="order-history__heading">
          <p className="order-history__eyebrow">
            Your Shopping Journey
          </p>

          <h1 className="order-history__title">
            My Orders
          </h1>

          <p className="order-history__subtitle">
            A look back at the pieces you've chosen.
          </p>
        </header>

        {sortedOrders.length === 0 ? (
          <section className="order-history__empty">
            <h2 className="order-history__empty-title">
              No Orders Yet
            </h2>

            <p className="order-history__empty-text">
              Your order history will appear here once
              you've placed your first order.
            </p>

            <Link
              to="/shop"
              className="order-history__shop-button"
            >
              Explore Collection
            </Link>
          </section>
        ) : (
          <>
            <p
              className="order-history__count"
              aria-live="polite"
            >
              {sortedOrders.length}{" "}
              {sortedOrders.length === 1 ? "Order" : "Orders"}
            </p>

            <div className="order-history__list">
              {sortedOrders.map((order) => (
                <article
                  className="order-card"
                  key={order.id}
                >
                  <div className="order-card__header">
                    <div>
                      <p className="order-card__label">
                        Order Number
                      </p>

                      <h2 className="order-card__number">
                        #{String(order.id).slice(-8)}
                      </h2>
                    </div>

                    <div className="order-card__date">
                      <p className="order-card__label">
                        Order Date
                      </p>

                      <p>{order.date || "Date unavailable"}</p>
                    </div>
                  </div>

                  <div className="order-card__items">
                    {Array.isArray(order.items) &&
                      order.items.map((item, index) => (
                        <div
                          className="order-card__item"
                          key={`${item.id}-${item.size || "default"}-${index}`}
                        >
                          <div className="order-card__image">
                            <img
                             src={getImagePath(item.image)}
                              alt={item.name || "Ordered product"}
                            />
                          </div>

                          <div className="order-card__details">
                            <h3>{item.name}</h3>

                            {item.size && (
                              <p>Size: {item.size}</p>
                            )}

                            <p>Quantity: {item.quantity}</p>
                          </div>

                          <p className="order-card__price">
                            ₹{formatPrice(
                              Number(item.price) *
                              Number(item.quantity)
                            )}
                          </p>
                        </div>
                      ))}
                  </div>

                  <div className="order-card__footer">
                    <div>
                      <p className="order-card__label">
                        Ordered By
                      </p>

                      <p>{order.customer?.name || "Customer"}</p>
                    </div>

                    <div className="order-card__total">
                      {order.subtotal !== undefined && (
                        <>
                          <div className="order-card__price-row">
                            <span>Subtotal</span>
                            <span>₹{formatPrice(order.subtotal)}</span>
                          </div>

                    <div className="order-card__price-row">
                      <span>Shipping</span>
                      <span>
                        {Number(order.shipping) === 0
                          ? "Free"
                          : `₹${formatPrice(order.shipping)}`}
                      </span>
                    </div>
                  </>
                )}

                <p className="order-card__label">
                  Order Total
                </p>

                <p>
                  ₹{formatPrice(order.total)}
                </p>
               </div>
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

export default OrderHistory;
