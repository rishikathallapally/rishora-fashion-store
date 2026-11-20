
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";
import WishlistButton from "../components/WishlistButton";
import "./Shop.css";

function Shop() {
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [sortOrder, setSortOrder] = useState("default");

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "low-to-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOrder === "high-to-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  const categories = [
    { label: "All", value: "all" },
    { label: "Women", value: "women" },
    { label: "Men", value: "men" },
    { label: "Accessories", value: "accessories" },
  ];

  return (
    <main className="shop">
      <div className="shop__container">
        <div className="shop__heading">
          <p className="shop__eyebrow">The RISHORA Edit</p>
          <h1 className="shop__title">Our Collection</h1>
          <p className="shop__subtitle">
            Explore timeless fashion pieces made for every occasion.
          </p>
        </div>

        <div className="shop__toolbar">
          <input
            className="shop__search"
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search products"
          />

          <select
            className="shop__sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Sort By</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        <div className="shop__filters">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`shop__filter-button ${
                selectedCategory === category.value
                  ? "shop__filter-button--active"
                  : ""
              }`}
              onClick={() => setSelectedCategory(category.value)}
              aria-pressed={selectedCategory === category.value}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="shop__results">
          <p>Our Products</p>
          <p>Total Products: {filteredProducts.length}</p>
        </div>

        <div className="shop__grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="shop__product" key={product.id}>
                <div className="shop__product-image">
                    <Link to={`/product/${product.id}`}>
                        <img
                            src={product.image}
                            alt={product.name}
                            onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                    </Link>
                  <WishlistButton productId={product.id} />
                </div>

                <h2 className="shop__product-name">
                  {product.name}
                </h2>

                <p className="shop__product-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="shop__product-link"
                >
                  View Details
                </Link>
              </article>
            ))
          ) : (
            <p className="shop__empty">
              No products found. Try another search.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default Shop;
