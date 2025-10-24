// src/viewmodels/CartViewModel.ts
import { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';

export const useCartViewModel = () => {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return { cart, total, addToCart, removeFromCart, clearCart };
};
