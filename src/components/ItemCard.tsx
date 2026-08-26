import { Link } from 'react-router-dom'
import type { FoodItem } from '../data/types'
import { useCart } from '../context/CartContext'
import DishImage from './DishImage'
import { formatCurrency } from '../utils/invoice'

export default function ItemCard({ item }: { item: FoodItem }) {
  const { lines, addItem, updateQuantity } = useCart()
  const quantity = lines.find((l) => l.itemId === item.id)?.quantity ?? 0

  return (
    <div className="item-card">
      <Link to={`/item/${item.id}`} className="item-card__image-link">
        <DishImage src={item.image} alt={item.name} className="item-card__image" />
      </Link>
      <div className="item-card__body">
        <Link to={`/item/${item.id}`} className="item-card__name">
          {item.name}
        </Link>
        <p className="item-card__price">{formatCurrency(item.pricePerPerson)} / person</p>
        <p className="item-card__description">{item.description}</p>
        <div className="item-card__controls">
          {quantity === 0 ? (
            <button type="button" className="btn btn-primary" onClick={() => addItem(item.id, 1)}>
              Add to cart
            </button>
          ) : (
            <div className="quantity-stepper">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => updateQuantity(item.id, quantity - 1)}
              >
                &minus;
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => updateQuantity(item.id, quantity + 1)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
