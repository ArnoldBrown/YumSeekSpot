// src/store/useCartStore.ts
import { create } from 'zustand';
import { Food } from '../models/Food';

interface CartItem extends Food {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (item: Food) => void;
  removeFromCart: (id: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((f) => f.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((f) =>
            f.id === item.id ? { ...f, quantity: f.quantity + 1 } : f
          ),
        };
      }
      return { cart: [...state.cart, { ...item, quantity: 1 }] };
    }),
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),
}));
