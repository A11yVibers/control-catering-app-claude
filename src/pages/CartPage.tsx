import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { foodItemsById } from '../data/foodItems';
import { formatCurrency } from '../utils/format';
import { MIN_PORTIONS, MAX_PORTIONS } from '../utils/dateUtils';
import { QuantityStepper } from '../components/QuantityStepper';

export function CartPage() {
  usePageTitle('Your cart');
  const { lines, setQuantity, removeItem, totalPortions, subtotal } = useCart();

  const isUnderMin = totalPortions > 0 && totalPortions < MIN_PORTIONS;
  const isOverMax = totalPortions > MAX_PORTIONS;
  const canCheckout = totalPortions >= MIN_PORTIONS && totalPortions <= MAX_PORTIONS;

  return (
    <>
      <div className="page-header">
        <h1>Your cart</h1>
        <p>Orders must total between {MIN_PORTIONS} and {MAX_PORTIONS} portions.</p>
      </div>

      {lines.length === 0 ? (
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <p>
            <Link to="/menu" className="button button-primary">
              Browse the menu
            </Link>
          </p>
        </div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="cart-table">
              <caption className="visually-hidden">Items in your cart</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Line total</th>
                  <th scope="col">
                    <span className="visually-hidden">Remove</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line) => {
                  const item = foodItemsById[line.itemId];
                  if (!item) return null;
                  return (
                    <tr key={line.itemId}>
                      <th scope="row" style={{ fontWeight: 600 }}>
                        <Link to={`/menu/item/${item.id}`}>{item.name}</Link>
                      </th>
                      <td>{formatCurrency(item.pricePerPortion)}</td>
                      <td>
                        <QuantityStepper
                          id={`cart-qty-${item.id}`}
                          label={item.name}
                          value={line.quantity}
                          min={1}
                          max={30}
                          onChange={(value) => setQuantity(item.id, value)}
                        />
                      </td>
                      <td>{formatCurrency(item.pricePerPortion * line.quantity)}</td>
                      <td>
                        <button type="button" className="button button-danger" onClick={() => removeItem(item.id)}>
                          Remove {item.name}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="cart-summary">
            <h2 className="visually-hidden">Order summary</h2>
            <dl>
              <dt>Total portions</dt>
              <dd>{totalPortions}</dd>
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </dl>
          </div>

          <p role="status" aria-live="polite">
            {isUnderMin &&
              `Add ${MIN_PORTIONS - totalPortions} more ${MIN_PORTIONS - totalPortions === 1 ? 'portion' : 'portions'} to reach the ${MIN_PORTIONS}-portion minimum.`}
            {isOverMax &&
              `Remove ${totalPortions - MAX_PORTIONS} ${totalPortions - MAX_PORTIONS === 1 ? 'portion' : 'portions'} to stay within the ${MAX_PORTIONS}-portion maximum.`}
          </p>

          <p>
            {canCheckout ? (
              <Link to="/checkout" className="button button-primary">
                Proceed to checkout
              </Link>
            ) : (
              <button type="button" className="button button-primary" disabled>
                Proceed to checkout
              </button>
            )}
          </p>
        </>
      )}
    </>
  );
}
