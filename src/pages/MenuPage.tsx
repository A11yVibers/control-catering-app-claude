import { useMemo, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { foodItemsById } from '../data/foodItems';
import { dayKeyFromDate, dayLabels, weeklyMenu } from '../data/menu';
import { FoodItemCard } from '../components/FoodItemCard';
import {
  formatLongDate,
  fromISODate,
  getPickupWindow,
  isPickupDateValid,
  toISODate,
} from '../utils/dateUtils';

const categoryLabels = {
  protein: 'Protein',
  vegetarian: 'Vegetarian',
  sides: 'Sides',
} as const;

export function MenuPage() {
  usePageTitle('Menu');
  const { pickupDate, setPickupDate } = useCart();
  const { min, max } = useMemo(() => getPickupWindow(), []);
  const minISO = toISODate(min);
  const maxISO = toISODate(max);

  const [dateError, setDateError] = useState('');

  const handleDateChange = (value: string) => {
    if (!value) {
      setDateError('');
      return;
    }
    if (!isPickupDateValid(value)) {
      setDateError(
        `Please choose a pickup date between ${formatLongDate(minISO)} and ${formatLongDate(maxISO)}.`,
      );
      return;
    }
    setDateError('');
    setPickupDate(value);
  };

  const dayKey = dayKeyFromDate(fromISODate(pickupDate));
  const dayMenu = weeklyMenu[dayKey];

  const groups: { key: keyof typeof categoryLabels; ids: string[] }[] = [
    { key: 'protein', ids: dayMenu.protein },
    { key: 'vegetarian', ids: dayMenu.vegetarian },
    { key: 'sides', ids: dayMenu.sides },
  ];

  return (
    <>
      <div className="page-header">
        <h1>Menu for {formatLongDate(pickupDate)}</h1>
        <p>
          {dayLabels[dayKey]}&apos;s menu features 5 protein dishes, 3 vegetarian dishes, and 2 sides. Choose a
          different pickup date below to see another day&apos;s menu.
        </p>
      </div>

      <div className="menu-toolbar">
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="pickup-date">Pickup date</label>
          <input
            id="pickup-date"
            type="date"
            autoComplete="off"
            min={minISO}
            max={maxISO}
            value={pickupDate}
            aria-describedby="pickup-date-hint pickup-date-error"
            aria-invalid={dateError ? 'true' : undefined}
            onChange={(event) => handleDateChange(event.target.value)}
          />
          <p id="pickup-date-hint" className="hint">
            Choose a date between {formatLongDate(minISO)} and {formatLongDate(maxISO)}.
          </p>
          <p id="pickup-date-error" className="error" role="alert">
            {dateError}
          </p>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.key} className="category-section" aria-labelledby={`${group.key}-heading`}>
          <h2 id={`${group.key}-heading`}>{categoryLabels[group.key]}</h2>
          <ul className="food-grid">
            {group.ids.map((id) => {
              const item = foodItemsById[id];
              if (!item) return null;
              return <FoodItemCard key={id} item={item} />;
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
