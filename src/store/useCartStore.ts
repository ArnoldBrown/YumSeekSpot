// src/store/useCartStore.ts
import { create } from 'zustand';
import { Food } from '../models/Food';

interface CartItem extends Food {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (item: Food) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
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
  increase: (id) =>
    set((state) => ({
      cart: state.cart.map((f) =>
        f.id === id ? { ...f, quantity: f.quantity + 1 } : f
      ),
    })),
  decrease: (id) =>
    set((state) => ({
      cart: state.cart
        .map((f) =>
          f.id === id ? { ...f, quantity: Math.max(1, f.quantity - 1) } : f
        )
        .filter((f) => f.quantity > 0),
    })),
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),
  clearCart: () => set({ cart: [] }),
}));
