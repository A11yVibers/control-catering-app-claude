import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findItemById } from '../data/menu'
import { toDateInputValue, minOrderDate } from '../utils/date'

export interface CartLine {
  itemId: string
  quantity: number
}

interface CartState {
  pickupDate: string // yyyy-mm-dd
  lines: CartLine[]
}

interface CartContextValue {
  pickupDate: string
  lines: CartLine[]
  setPickupDate: (date: string) => void
  addItem: (itemId: string, quantity?: number) => void
  updateQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  clearCart: () => void
  totalPortions: number
  subtotal: number
}

const STORAGE_KEY = 'homestyle-cart-v1'

function loadInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as CartState
      if (parsed && typeof parsed.pickupDate === 'string' && Array.isArray(parsed.lines)) {
        return parsed
      }
    }
  } catch {
    // ignore corrupt storage
  }
  return { pickupDate: toDateInputValue(minOrderDate()), lines: [] }
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(loadInitialState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function weekdayOf(dateStr: string): string {
    const [y, m, d] = dateStr.split('-').map(Number)
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long' })
  }

  function setPickupDate(date: string) {
    setState((prev) => {
      const weekdayChanged = prev.lines.length > 0 && weekdayOf(date) !== weekdayOf(prev.pickupDate)
      return { pickupDate: date, lines: weekdayChanged ? [] : prev.lines }
    })
  }

  function addItem(itemId: string, quantity = 1) {
    setState((prev) => {
      const existing = prev.lines.find((l) => l.itemId === itemId)
      if (existing) {
        return {
          ...prev,
          lines: prev.lines.map((l) =>
            l.itemId === itemId ? { ...l, quantity: l.quantity + quantity } : l,
          ),
        }
      }
      return { ...prev, lines: [...prev.lines, { itemId, quantity }] }
    })
  }

  function updateQuantity(itemId: string, quantity: number) {
    setState((prev) => ({
      ...prev,
      lines:
        quantity <= 0
          ? prev.lines.filter((l) => l.itemId !== itemId)
          : prev.lines.map((l) => (l.itemId === itemId ? { ...l, quantity } : l)),
    }))
  }

  function removeItem(itemId: string) {
    setState((prev) => ({ ...prev, lines: prev.lines.filter((l) => l.itemId !== itemId) }))
  }

  function clearCart() {
    setState((prev) => ({ ...prev, lines: [] }))
  }

  const { totalPortions, subtotal } = useMemo(() => {
    let portions = 0
    let sub = 0
    for (const line of state.lines) {
      const item = findItemById(line.itemId)
      if (!item) continue
      portions += line.quantity
      sub += line.quantity * item.pricePerPerson
    }
    return { totalPortions: portions, subtotal: sub }
  }, [state.lines])

  const value: CartContextValue = {
    pickupDate: state.pickupDate,
    lines: state.lines,
    setPickupDate,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    totalPortions,
    subtotal,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
