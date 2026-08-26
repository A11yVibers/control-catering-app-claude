import { useParams, Link, Navigate } from 'react-router-dom'
import { findItemById } from '../data/menu'
import { useCart } from '../context/CartContext'
import DishImage from '../components/DishImage'
import { formatCurrency } from '../utils/invoice'

export default function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const item = id ? findItemById(id) : undefined
  const { lines, addItem, updateQuantity } = useCart()

  if (!item) {
    return <Navigate to="/menu" replace />
  }

  const quantity = lines.find((l) => l.itemId === item.id)?.quantity ?? 0

  return (
    <div className="page item-detail-page">
      <Link to="/menu" className="back-link">
        &larr; Back to menu
      </Link>
      <div className="item-detail">
        <DishImage src={item.image} alt={item.name} className="item-detail__image" />
        <div className="item-detail__info">
          <span className={`category-tag category-tag--${item.category}`}>{item.category}</span>
          <h1>{item.name}</h1>
          <p className="item-detail__price">{formatCurrency(item.pricePerPerson)} / person</p>
          <p className="item-detail__description">{item.description}</p>

          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            {item.ingredients.map((ing) => (
              <li key={ing}>{ing}</li>
            ))}
          </ul>

          <div className="add-to-cart-row">
            {quantity === 0 ? (
              <button type="button" className="btn btn-primary" onClick={() => addItem(item.id, 1)}>
                Add to cart
              </button>
            ) : (
              <div className="quantity-stepper">
                <button type="button" onClick={() => updateQuantity(item.id, quantity - 1)}>
                  &minus;
                </button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.id, quantity + 1)}>
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="nutrition-facts">
        <h2>Nutrition Facts</h2>
        <p className="nutrition-facts__serving">Serving size: {item.servingSize}</p>
        <table>
          <tbody>
            <tr>
              <th scope="row">Calories</th>
              <td>{item.nutrition.calories}</td>
            </tr>
            <tr>
              <th scope="row">Protein</th>
              <td>{item.nutrition.proteinG} g</td>
            </tr>
            <tr>
              <th scope="row">Carbohydrates</th>
              <td>{item.nutrition.carbsG} g</td>
            </tr>
            <tr>
              <th scope="row">Fat</th>
              <td>{item.nutrition.fatG} g</td>
            </tr>
            <tr>
              <th scope="row">Fiber</th>
              <td>{item.nutrition.fiberG} g</td>
            </tr>
            <tr>
              <th scope="row">Sodium</th>
              <td>{item.nutrition.sodiumMg} mg</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  )
}
