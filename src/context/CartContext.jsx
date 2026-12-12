
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("nm-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever products change
  useEffect(() => {
    localStorage.setItem("nm-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
  setCartItems((previousItems) => {
    const existingItem = previousItems.find(
      (item) => item.name === product.name
    );

    if (existingItem) {
      return previousItems.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }

    return [...previousItems, { ...product, quantity }];
  });
};

  const removeFromCart = (productName) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.name !== productName)
    );
  };

  const updateQuantity = (productName, quantity) => {
    if (quantity < 1) return;

    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.name === productName
          ? { ...item, quantity }
          : item
      )
    );
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
