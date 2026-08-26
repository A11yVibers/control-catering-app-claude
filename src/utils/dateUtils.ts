export const MIN_LEAD_DAYS = 2;
export const MAX_LEAD_DAYS = 14;

export const MIN_PORTIONS = 6;
export const MAX_PORTIONS = 30;

function startOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromISODate(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function getPickupWindow(today: Date = new Date()) {
  const min = startOfDay(addDays(today, MIN_LEAD_DAYS));
  const max = startOfDay(addDays(today, MAX_LEAD_DAYS));
  return { min, max };
}

export function getDefaultPickupDate(today: Date = new Date()): Date {
  return getPickupWindow(today).min;
}

export function isPickupDateValid(dateISO: string, today: Date = new Date()): boolean {
  if (!dateISO) return false;
  const { min, max } = getPickupWindow(today);
  const date = startOfDay(fromISODate(dateISO));
  return date.getTime() >= min.getTime() && date.getTime() <= max.getTime();
}

export function formatLongDate(dateISO: string): string {
  const date = fromISODate(dateISO);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
