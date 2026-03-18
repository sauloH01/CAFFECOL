import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  totalItems: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  setItems: (items: CartItem[]) => void;
  clearCart: () => void;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,

      // Actualiza el carrito y suma cantidades automáticamente
      setItems: (newItems) => set({ 
        items: newItems, 
        totalItems: newItems.reduce((acc, item) => acc + item.quantity, 0) 
      }),

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === item.product.id && i.grindType === item.grindType
          );

          let updatedItems;
          if (existing) {
            updatedItems = state.items.map((i) =>
              i.id === existing.id ? { ...i, quantity: i.quantity + item.quantity } : i
            );
          } else {
            updatedItems = [...state.items, item];
          }

          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((acc, i) => acc + i.quantity, 0),
          };
        }),

      updateQuantity: (id, quantity) =>
        set((state) => {
          const updatedItems = state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          );
          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((acc, i) => acc + i.quantity, 0),
          };
        }),

      removeItem: (id) =>
        set((state) => {
          const updatedItems = state.items.filter((item) => item.id !== id);
          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((acc, i) => acc + i.quantity, 0),
          };
        }),

      clearCart: () => set({ items: [], totalItems: 0 }),

      totalPrice: () => {
        return get().items.reduce((acc, item) => acc + item.product.priceCents * item.quantity, 0);
      },
    }),
    {
      name: 'kafe-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);