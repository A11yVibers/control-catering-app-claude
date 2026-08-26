import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { foodItemsById } from '../data/foodItems';
import { getDefaultPickupDate, toISODate } from '../utils/dateUtils';

export interface CartLine {
  itemId: string;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  pickupDate: string;
  setPickupDate: (dateISO: string) => void;
  addItem: (itemId: string, quantity?: number) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  totalPortions: number;
  subtotal: number;
}

const CART_STORAGE_KEY = 'homestead-catering:cart';
const PICKUP_DATE_STORAGE_KEY = 'homestead-catering:pickup-date';

const CartContext = createContext<CartContextValue | null>(null);

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line?.itemId === 'string' && typeof line?.quantity === 'number' && line.quantity > 0,
    );
  } catch {
    return [];
  }
}

function loadPickupDate(): string {
  try {
    const raw = localStorage.getItem(PICKUP_DATE_STORAGE_KEY);
    if (raw) return raw;
  } catch {
    // ignore storage errors
  }
  return toISODate(getDefaultPickupDate());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => loadLines());
  const [pickupDate, setPickupDateState] = useState<string>(() => loadPickupDate());

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore storage errors (e.g. private browsing quota)
    }
  }, [lines]);

  useEffect(() => {
    try {
      localStorage.setItem(PICKUP_DATE_STORAGE_KEY, pickupDate);
    } catch {
      // ignore storage errors
    }
  }, [pickupDate]);

  const setPickupDate = useCallback((dateISO: string) => {
    setPickupDateState(dateISO);
  }, []);

  const addItem = useCallback((itemId: string, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((line) => line.itemId === itemId);
      if (existing) {
        return prev.map((line) =>
          line.itemId === itemId ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }
      return [...prev, { itemId, quantity }];
    });
  }, []);

  const setQuantity = useCallback((itemId: string, quantity: number) => {
    setLines((prev) => {
      if (quantity <= 0) return prev.filter((line) => line.itemId !== itemId);
      return prev.map((line) => (line.itemId === itemId ? { ...line, quantity } : line));
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setLines((prev) => prev.filter((line) => line.itemId !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const totalPortions = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines]);

  const subtotal = useMemo(
    () =>
      lines.reduce((sum, line) => {
        const item = foodItemsById[line.itemId];
        return item ? sum + item.pricePerPortion * line.quantity : sum;
      }, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      pickupDate,
      setPickupDate,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      totalPortions,
      subtotal,
    }),
    [lines, pickupDate, setPickupDate, addItem, setQuantity, removeItem, clearCart, totalPortions, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
