import { useMemo } from 'react'
import { useCart } from '../context/CartContext'
import PickupDatePicker from '../components/PickupDatePicker'
import ItemCard from '../components/ItemCard'
import { weekdayMenus, weekdayNames, categoryLabels } from '../data/menuData'
import { getWeekday, formatDisplayDate } from '../utils/date'
import type { Category } from '../types'

const categoryOrder: Category[] = ['protein', 'vegetarian', 'sides']

export default function MenuPage() {
  const { orderDate } = useCart()

  const weekday = orderDate ? getWeekday(orderDate) : null
  const menu = weekday !== null ? weekdayMenus[weekday] : null

  const grouped = useMemo(() => {
    if (!menu) return null
    return categoryOrder.map((cat) => ({
      category: cat,
      items: menu.filter((item) => item.category === cat),
    }))
  }, [menu])

  return (
    <div className="page menu-page">
      <section className="hero">
        <h1>Homemade catering, ready when you are</h1>
        <p>
          Pick a pickup date to see that day&rsquo;s menu. Every day of the week features its own lineup of
          proteins, vegetarian dishes and sides, cooked fresh to order.
        </p>
      </section>

      <PickupDatePicker />

      {!orderDate && (
        <p className="empty-state">Choose a pickup date above to browse that day&rsquo;s menu.</p>
      )}

      {orderDate && weekday !== null && (
        <>
          <h2 className="menu-day-heading">
            {weekdayNames[weekday]}&rsquo;s Menu <span>for pickup on {formatDisplayDate(orderDate)}</span>
          </h2>
          {grouped?.map(({ category, items }) => (
            <section key={category} className="menu-category">
              <h3>{categoryLabels[category]}</h3>
              <div className="item-grid">
                {items.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  )
}
