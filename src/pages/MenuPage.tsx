import { useMemo } from 'react'
import { useCart } from '../context/CartContext'
import { getMenuForDate } from '../data/menu'
import ItemCard from '../components/ItemCard'
import {
  minOrderDate,
  maxOrderDate,
  toDateInputValue,
  parseDateInputValue,
  formatDisplayDate,
} from '../utils/date'
import { BUSINESS } from '../data/business'

const CATEGORY_LABELS = {
  protein: 'Protein',
  vegetarian: 'Vegetarian',
  sides: 'Sides',
} as const

export default function MenuPage() {
  const { pickupDate, setPickupDate } = useCart()

  const min = useMemo(() => toDateInputValue(minOrderDate()), [])
  const max = useMemo(() => toDateInputValue(maxOrderDate()), [])
  const selectedDate = useMemo(() => parseDateInputValue(pickupDate), [pickupDate])
  const dayMenu = useMemo(() => getMenuForDate(selectedDate), [selectedDate])

  const grouped = useMemo(
    () => ({
      protein: dayMenu.items.filter((i) => i.category === 'protein'),
      vegetarian: dayMenu.items.filter((i) => i.category === 'vegetarian'),
      sides: dayMenu.items.filter((i) => i.category === 'sides'),
    }),
    [dayMenu],
  )

  return (
    <div className="page menu-page">
      <section className="menu-hero">
        <h1>{BUSINESS.name}</h1>
        <p className="tagline">{BUSINESS.tagline}</p>
      </section>

      <section className="date-picker">
        <label htmlFor="pickup-date">Choose your pickup date</label>
        <input
          id="pickup-date"
          type="date"
          min={min}
          max={max}
          value={pickupDate}
          onChange={(e) => setPickupDate(e.target.value)}
        />
        <p className="date-picker__hint">
          Orders can be placed {BUSINESS.minLeadDays}&ndash;{BUSINESS.maxLeadDays} days ahead. Showing the{' '}
          <strong>{dayMenu.day}</strong> menu for pickup on {formatDisplayDate(selectedDate)}.
        </p>
      </section>

      {(['protein', 'vegetarian', 'sides'] as const).map((category) => (
        <section key={category} className="menu-category">
          <h2 className={`category-heading category-heading--${category}`}>
            {CATEGORY_LABELS[category]}
          </h2>
          <div className="item-grid">
            {grouped[category].map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
