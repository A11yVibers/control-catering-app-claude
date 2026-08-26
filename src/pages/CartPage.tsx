import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getItemById } from '../data/menuData'
import { formatDisplayDate } from '../utils/date'
import { MIN_ORDER_PORTIONS, MAX_ORDER_PORTIONS } from '../utils/portions'

export default function CartPage() {
  const { orderDate, lines, updateQuantity, removeItem, totalPortions, subtotal } = useCart()
  const navigate = useNavigate()

  const portionsValid = totalPortions >= MIN_ORDER_PORTIONS && totalPortions <= MAX_ORDER_PORTIONS

  if (lines.length === 0) {
    return (
      <div className="page">
        <h1>Your cart</h1>
        <p className="empty-state">Your cart is empty. Browse the menu to add items.</p>
        <Link to="/" className="btn">
          View menu
        </Link>
      </div>
    )
  }

  return (
    <div className="page cart-page">
      <h1>Your cart</h1>
      {orderDate && <p className="cart-pickup-date">Pickup date: {formatDisplayDate(orderDate)}</p>}

      <div className="cart-lines">
        {lines.map((line) => {
          const item = getItemById(line.itemId)
          if (!item) return null
          return (
            <div key={line.itemId} className="cart-line">
              <img src={item.image} alt={item.name} className="cart-line-image" />
              <div className="cart-line-info">
                <Link to={`/item/${item.id}`}>{item.name}</Link>
                <span className="cart-line-price">${item.price.toFixed(2)} / person</span>
              </div>
              <div className="cart-line-controls">
                <label htmlFor={`qty-${line.itemId}`} className="sr-only">
                  Quantity for {item.name}
                </label>
                <input
                  id={`qty-${line.itemId}`}
                  type="number"
                  min={1}
                  max={30}
                  value={line.quantity}
                  onChange={(e) => updateQuantity(line.itemId, Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                />
                <button type="button" className="btn-link" onClick={() => removeItem(line.itemId)}>
                  Remove
                </button>
              </div>
              <div className="cart-line-total">${(item.price * line.quantity).toFixed(2)}</div>
            </div>
          )
        })}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-row">
          <span>Total portions</span>
          <span>{totalPortions}</span>
        </div>
        <div className="cart-summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        {!portionsValid && (
          <p className="form-error">
            Orders must serve between {MIN_ORDER_PORTIONS} and {MAX_ORDER_PORTIONS} people. You currently have{' '}
            {totalPortions} {totalPortions === 1 ? 'portion' : 'portions'} in your cart —{' '}
            {totalPortions < MIN_ORDER_PORTIONS
              ? `add at least ${MIN_ORDER_PORTIONS - totalPortions} more.`
              : `remove at least ${totalPortions - MAX_ORDER_PORTIONS}.`}
          </p>
        )}
        <button type="button" className="btn btn-primary" disabled={!portionsValid} onClick={() => navigate('/checkout')}>
          Proceed to checkout
        </button>
      </div>
    </div>
  )
}
