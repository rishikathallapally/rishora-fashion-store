
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import getStoredArray from "../utils/storage";
import "./WishlistButton.css";


function WishlistButton({ productId }) {
  const [isWishlisted, setIsWishlisted] = useState(() =>
    getStoredArray("wishlist").includes(productId)
  );

  useEffect(() => {
    function syncWishlist() {
      setIsWishlisted(getStoredArray("wishlist").includes(productId));
    }

    window.addEventListener("wishlistUpdated", syncWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", syncWishlist);
    };
  }, [productId]);

  function toggleWishlist() {
    const wishlist = getStoredArray("wishlist");

    const updatedWishlist = wishlist.includes(productId)
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    setIsWishlisted(updatedWishlist.includes(productId));
    window.dispatchEvent(new Event("wishlistUpdated"));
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
