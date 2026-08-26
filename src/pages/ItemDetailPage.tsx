import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { foodItemsById } from '../data/foodItems';
import { FoodImage } from '../components/FoodImage';
import { QuantityStepper } from '../components/QuantityStepper';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

const categoryLabels: Record<string, string> = {
  protein: 'Protein',
  vegetarian: 'Vegetarian',
  sides: 'Side',
};

export function ItemDetailPage() {
  const { itemId } = useParams();
  const item = itemId ? foodItemsById[itemId] : undefined;

  usePageTitle(item ? item.name : 'Item not found');

  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState('');

  if (!item) {
    return <Navigate to="/menu" replace />;
  }

  const handleAdd = () => {
    addItem(item.id, quantity);
    setConfirmation(`Added ${quantity} ${quantity === 1 ? 'portion' : 'portions'} of ${item.name} to your cart.`);
  };

  return (
    <>
      <p>
        <Link to="/menu">← Back to menu</Link>
      </p>
      <div className="item-detail">
        <div className="item-detail__image-wrap">
          <FoodImage src={item.imageUrl} alt={item.imageAlt} name={item.name} />
        </div>
        <div>
          <p>{categoryLabels[item.category]}</p>
          <h1>{item.name}</h1>
          <p className="food-card__price">{formatCurrency(item.pricePerPortion)} per portion</p>
          <p>{item.description}</p>

          <h2>Ingredients</h2>
          <p>{item.ingredients.join(', ')}.</p>

          {item.allergens.length > 0 && (
            <p>
              <strong>Contains:</strong> {item.allergens.join(', ')}.
            </p>
          )}

          <div className="food-card__actions" style={{ margin: '1.5rem 0' }}>
            <QuantityStepper id={`detail-qty-${item.id}`} label={item.name} value={quantity} min={1} max={30} onChange={setQuantity} />
            <button type="button" className="button button-primary" onClick={handleAdd}>
              Add {item.name} to cart
            </button>
          </div>
          <p role="status" aria-live="polite" className="hint">
            {confirmation}
          </p>
        </div>
      </div>

      <section aria-labelledby="nutrition-heading" style={{ marginTop: '2rem' }}>
        <h2 id="nutrition-heading">Nutrition facts</h2>
        <div className="table-scroll">
          <table className="nutrition-table">
            <caption>
              Nutrition facts for {item.name}, per serving ({item.nutrition.servingSize})
            </caption>
            <thead>
              <tr>
                <th scope="col">Nutrient</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Calories</th>
                <td>{item.nutrition.calories}</td>
              </tr>
              <tr>
                <th scope="row">Total fat</th>
                <td>{item.nutrition.totalFatG} g</td>
              </tr>
              <tr>
                <th scope="row">Saturated fat</th>
                <td>{item.nutrition.saturatedFatG} g</td>
              </tr>
              <tr>
                <th scope="row">Sodium</th>
                <td>{item.nutrition.sodiumMg} mg</td>
              </tr>
              <tr>
                <th scope="row">Total carbohydrates</th>
                <td>{item.nutrition.totalCarbsG} g</td>
              </tr>
              <tr>
                <th scope="row">Dietary fiber</th>
                <td>{item.nutrition.dietaryFiberG} g</td>
              </tr>
              <tr>
                <th scope="row">Sugars</th>
                <td>{item.nutrition.sugarsG} g</td>
              </tr>
              <tr>
                <th scope="row">Protein</th>
                <td>{item.nutrition.proteinG} g</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
