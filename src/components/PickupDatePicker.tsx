import { useMemo } from 'react'
import { getMinPickupDate, getMaxPickupDate, toISODate, formatDisplayDate } from '../utils/date'
import { useCart } from '../context/CartContext'

export default function PickupDatePicker() {
  const { orderDate, setOrderDate, lines } = useCart()
  const min = useMemo(() => toISODate(getMinPickupDate()), [])
  const max = useMemo(() => toISODate(getMaxPickupDate()), [])

  function handleChange(iso: string) {
    if (!iso) {
      setOrderDate(null)
      return
    }
    if (lines.length > 0 && iso !== orderDate) {
      const confirmed = window.confirm(
        'Changing your pickup date will clear the items currently in your cart, since each day has its own menu. Continue?',
      )
      if (!confirmed) return
    }
    setOrderDate(iso)
  }

  return (
    <div className="date-picker">
      <label htmlFor="pickup-date">Pickup date</label>
      <input
        id="pickup-date"
        type="date"
        min={min}
        max={max}
        value={orderDate ?? ''}
        onChange={(e) => handleChange(e.target.value)}
      />
      <p className="date-picker-hint">
        Orders must be placed at least 2 days and no more than 2 weeks in advance
        {orderDate ? ` — you're viewing the menu for ${formatDisplayDate(orderDate)}.` : '.'}
      </p>
    </div>
  )
}
