import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartLine } from '../types'
import { getItemById } from '../data/menuData'
import { readJSON, writeJSON } from '../utils/storage'

const CART_KEY = 'cc-cart-lines'
const ORDER_DATE_KEY = 'cc-order-date'

interface CartContextValue {
  orderDate: string | null
  setOrderDate: (iso: string | null) => void
  lines: CartLine[]
  addItem: (itemId: string, quantity: number) => void
  updateQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  clearCart: () => void
  totalPortions: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [orderDate, setOrderDateState] = useState<string | null>(() =>
    readJSON<string | null>(ORDER_DATE_KEY, null),
  )
  const [lines, setLines] = useState<CartLine[]>(() => readJSON<CartLine[]>(CART_KEY, []))

  useEffect(() => {
    writeJSON(CART_KEY, lines)
  }, [lines])

  useEffect(() => {
    writeJSON(ORDER_DATE_KEY, orderDate)
  }, [orderDate])

  function setOrderDate(iso: string | null) {
    setOrderDateState(iso)
    setLines([])
  }

  function addItem(itemId: string, quantity: number) {
    setLines((prev) => {
      const existing = prev.find((l) => l.itemId === itemId)
      if (existing) {
        return prev.map((l) => (l.itemId === itemId ? { ...l, quantity: l.quantity + quantity } : l))
      }
      return [...prev, { itemId, quantity }]
    })
  }

  function updateQuantity(itemId: string, quantity: number) {
    setLines((prev) => {
      if (quantity <= 0) return prev.filter((l) => l.itemId !== itemId)
      return prev.map((l) => (l.itemId === itemId ? { ...l, quantity } : l))
    })
  }

  function removeItem(itemId: string) {
    setLines((prev) => prev.filter((l) => l.itemId !== itemId))
  }

  function clearCart() {
    setLines([])
  }

  const { totalPortions, subtotal } = useMemo(() => {
    let portions = 0
    let sub = 0
    for (const line of lines) {
      const item = getItemById(line.itemId)
      if (!item) continue
      portions += line.quantity
      sub += line.quantity * item.price
    }
    return { totalPortions: portions, subtotal: sub }
  }, [lines])

  const value: CartContextValue = {
    orderDate,
    setOrderDate,
    lines,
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
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
