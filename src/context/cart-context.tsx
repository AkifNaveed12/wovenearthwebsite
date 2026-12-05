"use client";

import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useCallback,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  qty: number;
};

type CartState = { items: CartItem[] };

type Action =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; id: string; size: string }
  | { type: "SET_QTY"; id: string; size: string; qty: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

function key(id: string, size: string) {
  return `${id}__${size}`;
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items };
    case "ADD": {
      const k = key(action.item.id, action.item.size);
      const exists = state.items.find((i) => key(i.id, i.size) === k);
      if (exists) {
        return {
          items: state.items.map((i) =>
            key(i.id, i.size) === k ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case "REMOVE":
      return {
        items: state.items.filter(
          (i) => key(i.id, i.size) !== key(action.id, action.size)
        ),
      };
    case "SET_QTY": {
      if (action.qty < 1)
        return {
          items: state.items.filter(
            (i) => key(i.id, i.size) !== key(action.id, action.size)
          ),
        };
      return {
        items: state.items.map((i) =>
          key(i.id, i.size) === key(action.id, action.size)
            ? { ...i, qty: action.qty }
            : i
        ),
      };
    }
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  isHydrated: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("copperz_cart");
      if (saved) dispatch({ type: "HYDRATE", items: JSON.parse(saved) });
    } catch {}
    setIsHydrated(true);
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem("copperz_cart", JSON.stringify(state.items));
  }, [state.items]);

  // Close cart on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen]);

  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.items.reduce((s, i) => s + i.price * i.qty, 0);

  const addItem = useCallback((item: Omit<CartItem, "qty">) => {
    dispatch({ type: "ADD", item: { ...item, qty: 1 } });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string, size: string) => {
    dispatch({ type: "REMOVE", id, size });
  }, []);

  const setQty = useCallback((id: string, size: string, qty: number) => {
    dispatch({ type: "SET_QTY", id, size, qty });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        totalPrice,
        isOpen,
        isHydrated,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        setQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
