import products from "../data/products";

function getStoredArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function getValidCart() {
  const validItems = getStoredArray("cart")
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const product = products.find(
        (product) => product.id === Number(item.id)
      );

      const quantity = Number(item.quantity);

      if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return null;
      }

      const validSizes =
        product.category === "accessories"
          ? ["One Size"]
          : ["S", "M", "L", "XL"];

      if (!validSizes.includes(item.size)) {
        return null;
      }

      return {
        ...product,
        size: item.size,
        quantity: Math.min(10, quantity),
      };
    })
    .filter(Boolean);

  const cart = [];

  validItems.forEach((item) => {
    const existingItem = cart.find(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.size === item.size
    );

    if (existingItem) {
      existingItem.quantity = Math.min(
        10,
        existingItem.quantity + item.quantity
      );
    } else {
      cart.push(item);
    }
  });

  return cart;
}

export default getStoredArray;
