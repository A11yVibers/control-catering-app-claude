import { Link } from 'react-router-dom';
import type { FoodItem } from '../data/types';
import { FoodImage } from './FoodImage';
import { QuantityStepper } from './QuantityStepper';
import { formatCurrency } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export function FoodItemCard({ item }: { item: FoodItem }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState('');

  const handleAdd = () => {
    addItem(item.id, quantity);
    setConfirmation(`Added ${quantity} ${quantity === 1 ? 'portion' : 'portions'} of ${item.name} to your cart.`);
  };

  return (
    <li className="food-card">
      <div className="food-card__image-wrap">
        <FoodImage src={item.imageUrl} alt={item.imageAlt} name={item.name} />
      </div>
      <div className="food-card__body">
        <h3>
          <Link to={`/menu/item/${item.id}`}>{item.name}</Link>
        </h3>
        <p>{item.shortDescription}</p>
        <p className="food-card__price">
          {formatCurrency(item.pricePerPortion)} <span>per portion</span>
        </p>
        <div className="food-card__actions">
          <QuantityStepper
            id={`qty-${item.id}`}
            label={item.name}
            value={quantity}
            min={1}
            max={30}
            onChange={setQuantity}
          />
          <button type="button" className="button button-primary" onClick={handleAdd}>
            Add {item.name} to cart
          </button>
        </div>
        <p role="status" aria-live="polite" className="hint">
          {confirmation}
        </p>
      </div>
    </li>
  );
}
