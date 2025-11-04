import { create } from 'zustand';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  meta?: Record<string, any>;
};

interface CartState {
  items: CartItem[];
  add: (item: Omit<CartItem, 'quantity'>, qty?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setQty: (id: string, qty: number) => void;
  total: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  add: (item, qty = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + qty } : i)),
        };
      }
      return { items: [...state.items, { ...item, quantity: qty }] };
    }),
  remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
  setQty: (id, qty) =>
    set((state) => ({ items: state.items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, qty) } : i)) })),
  total: () => get().items.reduce((acc, i) => acc + i.price * i.quantity, 0),
}));
