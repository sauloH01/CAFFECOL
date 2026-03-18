'use client';

import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

type CartItem = {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
  imageUrl?: string;
};

type CartState = {
  items: CartItem[];
};

type CartAction =
  | { type: 'ADD'; payload: CartItem }
  | { type: 'REMOVE'; payload: { productId: string } }
  | { type: 'UPDATE'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR' };

const initialState: CartState = { items: [] };

const CartContext = createContext<{
  state: CartState;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}>({
  state: initialState,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
});

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.productId === action.payload.productId);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === action.payload.productId
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item,
          ),
        };
      }
      return { items: [...state.items, action.payload] };
    }
    case 'REMOVE':
      return { items: state.items.filter((item) => item.productId !== action.payload.productId) };
    case 'UPDATE':
      return {
        items: state.items.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (initial) => {
    if (typeof window === 'undefined') return initial;
    const saved = localStorage.getItem('kafe_cart');
    return saved ? JSON.parse(saved) : initial;
  });

  useEffect(() => {
    localStorage.setItem('kafe_cart', JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({
    state,
    addToCart: (item: CartItem) => dispatch({ type: 'ADD', payload: item }),
    removeFromCart: (productId: string) => dispatch({ type: 'REMOVE', payload: { productId } }),
    updateQuantity: (productId: string, quantity: number) => dispatch({ type: 'UPDATE', payload: { productId, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
  }), [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
