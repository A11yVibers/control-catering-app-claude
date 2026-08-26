import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getItemById, categoryLabels } from '../data/menuData'
import { useCart } from '../context/CartContext'

export default function ItemDetailPage() {
  const { itemId } = useParams<{ itemId: string }>()
  const navigate = useNavigate()
  const { addItem, orderDate } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const item = itemId ? getItemById(itemId) : undefined

  if (!item) {
    return (
      <div className="page">
        <p className="empty-state">We couldn&rsquo;t find that item.</p>
        <Link to="/" className="btn">
          Back to menu
        </Link>
      </div>
    )
  }

  function handleAdd() {
    if (!item) return
    addItem(item.id, qty)
    setAdded(true)
  }

  return (
    <div className="page item-detail-page">
      <button type="button" className="back-link" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <div className="item-detail-grid">
        <img src={item.image} alt={item.name} className="item-detail-image" />
        <div className="item-detail-info">
          <span className="item-detail-category">{categoryLabels[item.category]}</span>
          <h1>{item.name}</h1>
          <p className="item-detail-desc">{item.description}</p>
          <p className="item-card-price item-detail-price">${item.price.toFixed(2)} / person</p>

          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            {item.ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>

          <h2>Nutrition Facts</h2>
          <table className="nutrition-table">
            <caption>Serving size: {item.nutrition.servingSize}</caption>
            <tbody>
              <tr className="nutrition-calories">
                <th scope="row">Calories</th>
                <td>{item.nutrition.calories}</td>
              </tr>
              <tr>
                <th scope="row">Total Fat</th>
                <td>{item.nutrition.totalFatG} g</td>
              </tr>
              <tr>
                <th scope="row">Saturated Fat</th>
                <td>{item.nutrition.saturatedFatG} g</td>
              </tr>
              <tr>
                <th scope="row">Sodium</th>
                <td>{item.nutrition.sodiumMg} mg</td>
              </tr>
              <tr>
                <th scope="row">Total Carbohydrates</th>
                <td>{item.nutrition.totalCarbsG} g</td>
              </tr>
              <tr>
                <th scope="row">Dietary Fiber</th>
                <td>{item.nutrition.fiberG} g</td>
              </tr>
              <tr>
                <th scope="row">Sugars</th>
                <td>{item.nutrition.sugarG} g</td>
              </tr>
              <tr>
                <th scope="row">Protein</th>
                <td>{item.nutrition.proteinG} g</td>
              </tr>
            </tbody>
          </table>

          {orderDate ? (
            <div className="item-detail-add">
              <label htmlFor="detail-qty">Servings</label>
              <input
                id="detail-qty"
                type="number"
                min={1}
                max={30}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
              />
              <button type="button" className="btn" onClick={handleAdd}>
                {added ? 'Added to cart ✓' : 'Add to cart'}
              </button>
            </div>
          ) : (
            <p className="empty-state">Pick a pickup date from the menu page before adding items to your cart.</p>
          )}
        </div>
      </div>
    </div>
  )
}
