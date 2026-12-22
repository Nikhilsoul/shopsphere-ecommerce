
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

import {
  getCart as fetchCart,
  addToCart as addProductToCart,
  updateCartItem as updateProductQuantity,
  removeFromCart as removeProductFromCart,
  clearCart as clearCustomerCart,
} from "../services/cartService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch cart when customer logs in
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setCart(null);
      return;
    }

    const loadCart = async () => {
      try {
        setLoading(true);

        const response = await fetchCart();

        setCart(response.data);
      } catch (error) {
        console.error(
          "Failed to fetch cart:",
          error.response?.data?.message || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [user, authLoading]);

  // Add product
  const addItem = async (productId, quantity = 1) => {
    const response = await addProductToCart(productId, quantity);

    setCart(response.data);

    return response.data;
  };

  // Update quantity
  const updateItem = async (productId, quantity) => {
    const response = await updateProductQuantity(
      productId,
      quantity
    );

    setCart(response.data);

    return response.data;
  };

  // Remove product
  const removeItem = async (productId) => {
    const response = await removeProductFromCart(productId);

    setCart(response.data);

    return response.data;
  };

  // Clear cart
  const clearCart = async () => {
    const response = await clearCustomerCart();

    setCart(response.data);

    return response.data;
  };

  // Calculate total number of products
  const cartCount = (cart?.items || []).reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = (cart?.items || []).reduce(
    (total, item) => {
      return total + item.product.price * item.quantity;
    },
    0
  );

  const value = {
    cart,
    loading,
    cartCount,
    subtotal,
    addItem,
    updateItem,
    removeItem,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
