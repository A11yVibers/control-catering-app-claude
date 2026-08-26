import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { findItemById } from '../data/menu'
import DishImage from '../components/DishImage'
import { formatCurrency } from '../utils/invoice'
import { formatDisplayDate, parseDateInputValue } from '../utils/date'
import { BUSINESS } from '../data/business'

export default function CartPage() {
  const { lines, updateQuantity, removeItem, totalPortions, subtotal, pickupDate } = useCart()
  const navigate = useNavigate()

  const isPortionValid = totalPortions >= BUSINESS.minPortion && totalPortions <= BUSINESS.maxPortion

  if (lines.length === 0) {
    return (
      <div className="page cart-page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/menu" className="btn btn-primary">
          Browse the menu
        </Link>
      </div>
    )
  }

  return (
    <div className="page cart-page">
      <h1>Your Cart</h1>
      <p className="cart-pickup-date">
        Pickup date: <strong>{formatDisplayDate(parseDateInputValue(pickupDate))}</strong>{' '}
        <Link to="/menu">change</Link>
      </p>

      <ul className="cart-lines">
        {lines.map((line) => {
          const item = findItemById(line.itemId)
          if (!item) return null
          return (
            <li key={line.itemId} className="cart-line">
              <DishImage src={item.image} alt={item.name} className="cart-line__image" />
              <div className="cart-line__info">
                <Link to={`/item/${item.id}`}>{item.name}</Link>
                <p>{formatCurrency(item.pricePerPerson)} / person</p>
              </div>
              <div className="quantity-stepper">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => updateQuantity(item.id, line.quantity - 1)}
                >
                  &minus;
                </button>
                <span aria-live="polite">{line.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => updateQuantity(item.id, line.quantity + 1)}
                >
                  +
                </button>
              </div>
              <p className="cart-line__total">{formatCurrency(item.pricePerPerson * line.quantity)}</p>
              <button
                type="button"
                className="btn btn-link remove-btn"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </li>
          )
        })}
      </ul>

      <div className="cart-summary">
        <p>
          Total servings: <strong>{totalPortions}</strong>
        </p>
        {!isPortionValid && (
          <p className="form-error">
            Orders must total between {BUSINESS.minPortion} and {BUSINESS.maxPortion} servings.{' '}
            {totalPortions < BUSINESS.minPortion
              ? `Add ${BUSINESS.minPortion - totalPortions} more.`
              : `Remove ${totalPortions - BUSINESS.maxPortion}.`}
          </p>
        )}
        <p className="cart-summary__subtotal">
          Subtotal: <strong>{formatCurrency(subtotal)}</strong>
        </p>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!isPortionValid}
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}
