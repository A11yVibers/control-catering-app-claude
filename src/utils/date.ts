import type { Weekday } from '../types'

const MS_PER_DAY = 24 * 60 * 60 * 1000

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

export function toISODate(date: Date): string {
  const d = startOfDay(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function fromISODate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Orders must be placed at least 2 and at most 14 days before the pickup date. */
export const MIN_LEAD_DAYS = 2
export const MAX_LEAD_DAYS = 14

export function getMinPickupDate(today: Date = new Date()): Date {
  return startOfDay(addDays(today, MIN_LEAD_DAYS))
}

export function getMaxPickupDate(today: Date = new Date()): Date {
  return startOfDay(addDays(today, MAX_LEAD_DAYS))
}

export function isValidPickupDate(iso: string, today: Date = new Date()): boolean {
  if (!iso) return false
  const date = startOfDay(fromISODate(iso))
  const min = getMinPickupDate(today)
  const max = getMaxPickupDate(today)
  return date.getTime() >= min.getTime() && date.getTime() <= max.getTime()
}

export function getWeekday(iso: string): Weekday {
  return fromISODate(iso).getDay() as Weekday
}

export function formatDisplayDate(iso: string): string {
  return fromISODate(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export { MS_PER_DAY }
