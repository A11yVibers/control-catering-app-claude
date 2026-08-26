import { useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { foodItemsById } from '../data/foodItems';
import { formatCurrency } from '../utils/format';
import {
  MIN_PORTIONS,
  MAX_PORTIONS,
  formatLongDate,
  getPickupWindow,
  isPickupDateValid,
  toISODate,
} from '../utils/dateUtils';
import { buildInvoiceLines, generateOrderId, saveInvoice } from '../utils/invoice';
import type { Invoice } from '../utils/invoice';

const pickupTimeOptions = [
  { value: '11:00-13:00', label: '11:00 AM – 1:00 PM' },
  { value: '13:00-15:00', label: '1:00 PM – 3:00 PM' },
  { value: '15:00-17:00', label: '3:00 PM – 5:00 PM' },
];

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  pickupDate?: string;
  pickupTime?: string;
  paymentMethod?: string;
}

export function CheckoutPage() {
  usePageTitle('Checkout');
  const navigate = useNavigate();
  const { lines, pickupDate, setPickupDate, totalPortions, subtotal, clearCart } = useCart();
  const { min, max } = useMemo(() => getPickupWindow(), []);
  const minISO = toISODate(min);
  const maxISO = toISODate(max);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [instructions, setInstructions] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');

  const formTopRef = useRef<HTMLParagraphElement>(null);

  const canCheckout = totalPortions >= MIN_PORTIONS && totalPortions <= MAX_PORTIONS;

  if (lines.length === 0 || !canCheckout) {
    return <Navigate to="/cart" replace />;
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Enter your full name.';
    if (!phone.trim()) next.phone = 'Enter a phone number we can reach you at.';
    else if (!/^[\d\s()+-]{7,}$/.test(phone.trim())) next.phone = 'Enter a valid phone number.';
    if (!email.trim()) next.email = 'Enter your email address.';
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!pickupDate || !isPickupDateValid(pickupDate)) {
      next.pickupDate = `Choose a pickup date between ${formatLongDate(minISO)} and ${formatLongDate(maxISO)}.`;
    }
    if (!pickupTime) next.pickupTime = 'Choose a pickup time window.';
    if (!paymentMethod) next.paymentMethod = 'Choose a payment method.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitError('There are errors in the form below. Please review the highlighted fields.');
      formTopRef.current?.focus();
      return;
    }

    setSubmitError('');

    const invoiceLines = buildInvoiceLines(lines, (id) => foodItemsById[id]);
    const timeLabel = pickupTimeOptions.find((option) => option.value === pickupTime)?.label ?? pickupTime;
    const paymentLabel = paymentMethod === 'cash' ? 'Cash on pickup' : 'Card on pickup';

    const invoice: Invoice = {
      orderId: generateOrderId(),
      placedAt: new Date().toISOString(),
      pickupDate,
      pickupWindow: timeLabel,
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      paymentMethod: paymentLabel,
      specialInstructions: instructions.trim(),
      lines: invoiceLines,
      totalPortions,
      subtotal,
    };

    saveInvoice(invoice);
    clearCart();
    navigate(`/invoice/${invoice.orderId}`, { replace: true });
  };

  return (
    <>
      <div className="page-header">
        <h1>Checkout</h1>
        <p ref={formTopRef} tabIndex={-1}>
          Review your order and provide your pickup and contact details.
        </p>
      </div>

      {submitError && (
        <p className="status-banner status-banner--error" role="alert">
          {submitError}
        </p>
      )}

      <div className="checkout-grid">
        <form onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Contact information</legend>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'name-error' : undefined}
                onChange={(event) => setName(event.target.value)}
              />
              {errors.name && (
                <p id="name-error" className="error">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                aria-invalid={errors.phone ? 'true' : undefined}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                onChange={(event) => setPhone(event.target.value)}
              />
              {errors.phone && (
                <p id="phone-error" className="error">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email && (
                <p id="email-error" className="error">
                  {errors.email}
                </p>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend>Pickup details</legend>
            <div className="field">
              <label htmlFor="pickup-date-checkout">Pickup date</label>
              <input
                id="pickup-date-checkout"
                type="date"
                autoComplete="off"
                min={minISO}
                max={maxISO}
                value={pickupDate}
                aria-invalid={errors.pickupDate ? 'true' : undefined}
                aria-describedby={errors.pickupDate ? 'pickup-date-checkout-error' : undefined}
                onChange={(event) => setPickupDate(event.target.value)}
              />
              {errors.pickupDate && (
                <p id="pickup-date-checkout-error" className="error">
                  {errors.pickupDate}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="pickup-time">Pickup time window</label>
              <select
                id="pickup-time"
                value={pickupTime}
                aria-invalid={errors.pickupTime ? 'true' : undefined}
                aria-describedby={errors.pickupTime ? 'pickup-time-error' : undefined}
                onChange={(event) => setPickupTime(event.target.value)}
              >
                <option value="">Select a pickup time</option>
                {pickupTimeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.pickupTime && (
                <p id="pickup-time-error" className="error">
                  {errors.pickupTime}
                </p>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend>Payment method</legend>
            <label className="radio-option" htmlFor="payment-cash">
              <input
                type="radio"
                id="payment-cash"
                name="payment-method"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
              />
              Cash on pickup
            </label>
            <label className="radio-option" htmlFor="payment-card">
              <input
                type="radio"
                id="payment-card"
                name="payment-method"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              Card on pickup (chip/tap terminal)
            </label>
            {errors.paymentMethod && <p className="error">{errors.paymentMethod}</p>}
          </fieldset>

          <fieldset>
            <legend>Special instructions</legend>
            <div className="field">
              <label htmlFor="instructions">Allergies, substitutions, or other notes (optional)</label>
              <textarea
                id="instructions"
                value={instructions}
                onChange={(event) => setInstructions(event.target.value)}
              />
            </div>
          </fieldset>

          <button type="submit" className="button button-primary">
            Place order
          </button>
        </form>

        <aside className="order-summary-box" aria-labelledby="order-summary-heading">
          <h2 id="order-summary-heading">Order summary</h2>
          <ul>
            {lines.map((line) => {
              const item = foodItemsById[line.itemId];
              if (!item) return null;
              return (
                <li key={line.itemId}>
                  <span>
                    {item.name} × {line.quantity}
                  </span>
                  <span>{formatCurrency(item.pricePerPortion * line.quantity)}</span>
                </li>
              );
            })}
          </ul>
          <p>
            <strong>Total portions:</strong> {totalPortions}
          </p>
          <p>
            <strong>Subtotal:</strong> {formatCurrency(subtotal)}
          </p>
          <p>Payment is collected at pickup — no payment information is submitted online.</p>
        </aside>
      </div>
    </>
  );
}
