
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";
import WishlistButton from "../components/WishlistButton";
import getImagePath from "../utils/imagePath";
import "./Shop.css";

function ProductImage({ product }) {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      to={`/product/${product.id}`}
      aria-label={`View ${product.name} details`}
    >
      {imageError ? (
        <div
          className="shop__image-placeholder"
          role="img"
          aria-label={`${product.name} image unavailable`}
        >
          RISHORA
        </div>
      ) : (
        <img
          src={getImagePath(product.image)}
          alt={product.name}
          onError={() => setImageError(true)}
        />
      )}
    </Link>
  );
}

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") || "";

  const validCategories = [
    "all",
    "women",
    "men",
    "accessories",
  ];

  const categoryParam = searchParams.get("category");

  const selectedCategory = validCategories.includes(categoryParam)
    ? categoryParam
    : "all";

  const [sortOrder, setSortOrder] = useState("default");

function updateSearch(value) {
  const updatedParams = new URLSearchParams(searchParams);

  if (value.trim()) {
    updatedParams.set("search", value);
  } else {
    updatedParams.delete("search");
  }

  setSearchParams(updatedParams, { replace: true });
}

function updateCategory(category) {
  const updatedParams = new URLSearchParams(searchParams);

  if (category === "all") {
    updatedParams.delete("category");
  } else {
    updatedParams.set("category", category);
  }

  setSearchParams(updatedParams);
}

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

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
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => updateSearch(event.target.value)}
            aria-label="Search products"
          />

          <select
            className="shop__sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Sort By</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        <div
          className="shop__filters"
          role="group"
          aria-label="Product categories"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`shop__filter-button ${
                selectedCategory === category.value
                  ? "shop__filter-button--active"
                  : ""
              }`}
              onClick={() => updateCategory(category.value)}
              aria-pressed={selectedCategory === category.value}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="shop__results">
          <p>Our Products</p>
          <p aria-live="polite" aria-atomic="true">Total Products: {filteredProducts.length}</p>
        </div>

        <div className="shop__grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="shop__product" key={product.id}>
                <div className="shop__product-image">
                  <ProductImage product={product} />

                  <WishlistButton productId={product.id} />
                </div>

                <h2 className="shop__product-name">
                  {product.name}
                </h2>

                <p className="shop__product-price">
                  <span className="sr-only">Price: </span>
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
