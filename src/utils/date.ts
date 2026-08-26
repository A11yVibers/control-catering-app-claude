import { BUSINESS } from '../data/business'

function startOfDay(d: Date): Date {
  const copy = new Date(d)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function todayStart(): Date {
  return startOfDay(new Date())
}

export function minOrderDate(): Date {
  const d = todayStart()
  d.setDate(d.getDate() + BUSINESS.minLeadDays)
  return d
}

export function maxOrderDate(): Date {
  const d = todayStart()
  d.setDate(d.getDate() + BUSINESS.maxLeadDays)
  return d
}

export function toDateInputValue(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseDateInputValue(value: string): Date {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isValidOrderDate(date: Date): boolean {
  const t = startOfDay(date).getTime()
  return t >= minOrderDate().getTime() && t <= maxOrderDate().getTime()
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
