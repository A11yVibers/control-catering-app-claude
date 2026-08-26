import type { Invoice, ContactMessage } from '../types'
import { readJSON, writeJSON } from './storage'

const INVOICES_KEY = 'cc-invoices'
const MESSAGES_KEY = 'cc-contact-messages'

export function generateOrderId(): string {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  const stamp = Date.now().toString(36).toUpperCase()
  return `INV-${stamp}-${rand}`
}

export function saveInvoice(invoice: Invoice): void {
  const all = readJSON<Invoice[]>(INVOICES_KEY, [])
  all.push(invoice)
  writeJSON(INVOICES_KEY, all)
}

export function getInvoice(id: string): Invoice | undefined {
  const all = readJSON<Invoice[]>(INVOICES_KEY, [])
  return all.find((inv) => inv.id === id)
}

export function generateMessageId(): string {
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase()
  const stamp = Date.now().toString(36).toUpperCase()
  return `MSG-${stamp}-${rand}`
}

export function saveContactMessage(message: ContactMessage): void {
  const all = readJSON<ContactMessage[]>(MESSAGES_KEY, [])
  all.push(message)
  writeJSON(MESSAGES_KEY, all)
}
