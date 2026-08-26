import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { FoodItem } from '../types'
import { useCart } from '../context/CartContext'

export default function ItemCard({ item }: { item: FoodItem }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  function handleAdd() {
    addItem(item.id, qty)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1500)
  }

  return (
    <div className="item-card">
      <Link to={`/item/${item.id}`} className="item-card-image-link">
        <img src={item.image} alt={item.name} loading="lazy" className="item-card-image" />
      </Link>
      <div className="item-card-body">
        <Link to={`/item/${item.id}`} className="item-card-name">
          {item.name}
        </Link>
        <p className="item-card-desc">{item.description}</p>
        <div className="item-card-footer">
          <span className="item-card-price">${item.price.toFixed(2)} / person</span>
          <div className="item-card-controls">
            <input
              type="number"
              min={1}
              max={30}
              value={qty}
              aria-label={`Quantity for ${item.name}`}
              onChange={(e) => setQty(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
            />
            <button type="button" onClick={handleAdd} className="btn btn-small">
              {justAdded ? 'Added ✓' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
