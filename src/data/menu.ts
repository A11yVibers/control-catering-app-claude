import type { DayKey, DayMenu } from './types';

// Every day pairs a distinct set of proteins/vegetarian dishes, so the
// combined 10-item menu is unique for each day of the week.
export const weeklyMenu: Record<DayKey, DayMenu> = {
  monday: { protein: ['p1', 'p2', 'p3', 'p4', 'p5'], vegetarian: ['v1', 'v2', 'v3'], sides: ['s1', 's2'] },
  tuesday: { protein: ['p4', 'p5', 'p6', 'p7', 'p8'], vegetarian: ['v4', 'v5', 'v6'], sides: ['s3', 's4'] },
  wednesday: { protein: ['p7', 'p8', 'p1', 'p2', 'p3'], vegetarian: ['v1', 'v3', 'v5'], sides: ['s1', 's3'] },
  thursday: { protein: ['p2', 'p3', 'p4', 'p5', 'p6'], vegetarian: ['v2', 'v4', 'v6'], sides: ['s2', 's4'] },
  friday: { protein: ['p5', 'p6', 'p7', 'p8', 'p1'], vegetarian: ['v1', 'v4', 'v5'], sides: ['s1', 's4'] },
  saturday: { protein: ['p8', 'p1', 'p2', 'p3', 'p4'], vegetarian: ['v2', 'v3', 'v6'], sides: ['s2', 's3'] },
  sunday: { protein: ['p3', 'p4', 'p5', 'p6', 'p7'], vegetarian: ['v1', 'v3', 'v4'], sides: ['s1', 's2'] },
};

export const dayLabels: Record<DayKey, string> = {
  sunday: 'Sunday',
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
};

const dayKeysByIndex: DayKey[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export function dayKeyFromDate(date: Date): DayKey {
  return dayKeysByIndex[date.getDay()];
}
