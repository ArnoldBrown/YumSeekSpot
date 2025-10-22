import { useCartStore } from '../store/useCartStore';

export const useCartViewModel = () => {
  const { items, removeFromCart, clearCart } = useCartStore();
  const total = items.reduce((sum, i) => sum + i.price, 0);
  return { items, total, removeFromCart, clearCart };
};
