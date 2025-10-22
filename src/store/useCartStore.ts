import { create } from 'zustand';

interface FoodItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartState {
  items: FoodItem[];
  addToCart: (item: FoodItem) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (item) => set((state) => ({ items: [...state.items, item] })),
  removeFromCart: (id) =>
    set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clearCart: () => set({ items: [] }),
}));
