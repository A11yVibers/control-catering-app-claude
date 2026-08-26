import type { CartLine } from '../context/CartContext';

export interface InvoiceLine {
  itemId: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Invoice {
  orderId: string;
  placedAt: string;
  pickupDate: string;
  pickupWindow: string;
  customerName: string;
  phone: string;
  email: string;
  paymentMethod: string;
  specialInstructions: string;
  lines: InvoiceLine[];
  totalPortions: number;
  subtotal: number;
}

const ORDERS_STORAGE_KEY = 'homestead-catering:orders';

export function generateOrderId(): string {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  const stamp = Date.now().toString(36).toUpperCase();
  return `HC-${stamp}-${random}`;
}

export function saveInvoice(invoice: Invoice): void {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const existing: Invoice[] = raw ? JSON.parse(raw) : [];
    existing.push(invoice);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // If storage is unavailable, the invoice is still shown to the customer
    // for this session even though it won't persist for the owner.
  }
}

export function getInvoiceById(orderId: string): Invoice | null {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return null;
    const existing: Invoice[] = JSON.parse(raw);
    return existing.find((invoice) => invoice.orderId === orderId) ?? null;
  } catch {
    return null;
  }
}

export function buildInvoiceLines(lines: CartLine[], lookup: (id: string) => { name: string; category: string; pricePerPortion: number } | undefined): InvoiceLine[] {
  return lines
    .map((line) => {
      const item = lookup(line.itemId);
      if (!item) return null;
      return {
        itemId: line.itemId,
        name: item.name,
        category: item.category,
        quantity: line.quantity,
        unitPrice: item.pricePerPortion,
        lineTotal: item.pricePerPortion * line.quantity,
      };
    })
    .filter((line): line is InvoiceLine => line !== null);
}
