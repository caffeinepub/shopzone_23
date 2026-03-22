import {
  type CartItem,
  getCart,
  addToCart as storageAddToCart,
  clearCart as storageClearCart,
  removeFromCart as storageRemoveFromCart,
  updateCartItemQty,
} from "@/utils/storage";
import { useCallback, useState } from "react";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => getCart());

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      const updated = storageAddToCart(item, quantity);
      setCart([...updated]);
    },
    [],
  );

  const updateQty = useCallback((id: number, delta: number) => {
    const updated = updateCartItemQty(id, delta);
    setCart([...updated]);
  }, []);

  const removeItem = useCallback((id: number) => {
    const updated = storageRemoveFromCart(id);
    setCart([...updated]);
  }, []);

  const clearCart = useCallback(() => {
    storageClearCart();
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
  };
}
