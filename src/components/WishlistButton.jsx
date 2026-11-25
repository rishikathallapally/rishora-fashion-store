
import { useState } from "react";
import { Heart } from "lucide-react";
import "./WishlistButton.css";

function WishlistButton({ productId }) {
  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    return wishlist.includes(productId);
  });

  function toggleWishlist() {
    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    let updatedWishlist;

    if (wishlist.includes(productId)) {
      updatedWishlist = wishlist.filter(
        (id) => id !== productId
      );
    } else {
      updatedWishlist = [...wishlist, productId];
    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    setIsWishlisted(updatedWishlist.includes(productId));
  }

  return (
    <button
      className={`wishlist-button ${
        isWishlisted ? "wishlist-button--active" : ""
      }`}
      onClick={toggleWishlist}
      aria-label={
        isWishlisted
          ? "Remove from wishlist"
          : "Add to wishlist"
      }
      aria-pressed={isWishlisted}
      type="button"
    >
      <Heart
        size={20}
        fill={isWishlisted ? "currentColor" : "none"}
        color="currentColor"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </button>
  );
}

export default WishlistButton;
