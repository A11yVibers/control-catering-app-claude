import { findItemById } from '../data/menu'
import type { CartLine } from '../context/CartContext'

export interface InvoiceLine {
  itemId: string
  name: string
  quantity: number
  pricePerPerson: number
  lineTotal: number
}

export interface Invoice {
  invoiceNumber: string
  createdAt: string // ISO timestamp
  pickupDate: string // yyyy-mm-dd
  customer: {
    name: string
    phone: string
    email: string
  }
  paymentMethod: 'card' | 'cash'
  cardLast4?: string
  specialInstructions: string
  lines: InvoiceLine[]
  totalPortions: number
  subtotal: number
  tax: number
  total: number
}

const TAX_RATE = 0.0825
const INVOICE_STORAGE_KEY = 'homestyle-invoices-v1'

export function buildInvoiceLines(lines: CartLine[]): InvoiceLine[] {
  return lines
    .map((line) => {
      const item = findItemById(line.itemId)
      if (!item) return null
      return {
        itemId: item.id,
        name: item.name,
        quantity: line.quantity,
        pricePerPerson: item.pricePerPerson,
        lineTotal: Math.round(item.pricePerPerson * line.quantity * 100) / 100,
      }
    })
    .filter((l): l is InvoiceLine => l !== null)
}

export function generateInvoiceNumber(): string {
  const now = new Date()
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate(),
  ).padStart(2, '0')}`
  const randomPart = Math.floor(1000 + Math.random() * 9000)
  return `HK-${datePart}-${randomPart}`
}

export function computeTotals(lines: InvoiceLine[]): { subtotal: number; tax: number; total: number } {
  const subtotal = Math.round(lines.reduce((sum, l) => sum + l.lineTotal, 0) * 100) / 100
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100
  const total = Math.round((subtotal + tax) * 100) / 100
  return { subtotal, tax, total }
}

export function saveInvoice(invoice: Invoice): void {
  const all = loadAllInvoices()
  all.push(invoice)
  localStorage.setItem(INVOICE_STORAGE_KEY, JSON.stringify(all))
}

export function loadAllInvoices(): Invoice[] {
  try {
    const raw = localStorage.getItem(INVOICE_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function findInvoice(invoiceNumber: string): Invoice | undefined {
  return loadAllInvoices().find((inv) => inv.invoiceNumber === invoiceNumber)
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}
