import { useMemo, useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getItemById } from '../data/menuData'
import { formatDisplayDate } from '../utils/date'
import { MIN_ORDER_PORTIONS, MAX_ORDER_PORTIONS } from '../utils/portions'
import { generateOrderId, saveInvoice } from '../utils/invoice'
import type { Invoice, InvoiceLine, PaymentMethod } from '../types'

const PICKUP_TIMES = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[\d\s()+-]{7,20}$/

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { orderDate, lines, totalPortions, subtotal, clearCart } = useCart()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [pickupTime, setPickupTime] = useState(PICKUP_TIMES[0])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const [cardholderName, setCardholderName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvc, setCardCvc] = useState('')
  const [instructions, setInstructions] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const portionsValid = totalPortions >= MIN_ORDER_PORTIONS && totalPortions <= MAX_ORDER_PORTIONS

  const invoiceLines: InvoiceLine[] = useMemo(
    () =>
      lines
        .map((line) => {
          const item = getItemById(line.itemId)
          if (!item) return null
          return {
            itemId: item.id,
            name: item.name,
            category: item.category,
            unitPrice: item.price,
            quantity: line.quantity,
            lineTotal: item.price * line.quantity,
          }
        })
        .filter((l): l is InvoiceLine => l !== null),
    [lines],
  )

  if (!orderDate || lines.length === 0 || !portionsValid) {
    return <Navigate to="/cart" replace />
  }

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Full name is required.'
    if (!EMAIL_RE.test(email)) errs.email = 'Enter a valid email address.'
    if (!PHONE_RE.test(phone)) errs.phone = 'Enter a valid phone number.'
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s+/g, '')
      if (!/^\d{13,19}$/.test(digits)) errs.cardNumber = 'Enter a valid card number (13–19 digits).'
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) errs.cardExpiry = 'Use MM/YY format.'
      if (!/^\d{3,4}$/.test(cardCvc)) errs.cardCvc = 'Enter a valid CVC.'
      if (!cardholderName.trim()) errs.cardholderName = 'Cardholder name is required.'
    }
    return errs
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0 || !orderDate) return

    const digits = cardNumber.replace(/\s+/g, '')
    const invoice: Invoice = {
      id: generateOrderId(),
      placedAt: new Date().toISOString(),
      pickupDate: orderDate,
      pickupTime,
      customer: { name: name.trim(), email: email.trim(), phone: phone.trim() },
      payment:
        paymentMethod === 'card'
          ? {
              method: 'card',
              cardholderName: cardholderName.trim(),
              cardLast4: digits.slice(-4),
              cardExpiry,
            }
          : { method: 'cash' },
      specialInstructions: instructions.trim(),
      lines: invoiceLines,
      totalPortions,
      subtotal,
    }

    saveInvoice(invoice)
    clearCart()
    navigate(`/invoice/${invoice.id}`)
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>
      <p className="cart-pickup-date">
        Pickup on {formatDisplayDate(orderDate)} &middot; {totalPortions} portions &middot; ${subtotal.toFixed(2)}{' '}
        subtotal
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Contact information</legend>
          <div className="form-row">
            <label htmlFor="name">Full name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>
          <div className="form-row">
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>
        </fieldset>

        <fieldset>
          <legend>Pickup</legend>
          <div className="form-row">
            <label htmlFor="pickup-time">Pickup time</label>
            <select id="pickup-time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)}>
              {PICKUP_TIMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Payment method</legend>
          <div className="payment-options">
            <label className="radio-option">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
              />
              Cash on pickup
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              Card on pickup
            </label>
          </div>

          {paymentMethod === 'card' && (
            <div className="card-fields">
              <p className="form-hint">
                We don&rsquo;t process payments online — this just lets us have your card ready at pickup. Only the
                last 4 digits are saved to your invoice.
              </p>
              <div className="form-row">
                <label htmlFor="cardholder-name">Cardholder name</label>
                <input
                  id="cardholder-name"
                  type="text"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value)}
                />
                {errors.cardholderName && <p className="form-error">{errors.cardholderName}</p>}
              </div>
              <div className="form-row">
                <label htmlFor="card-number">Card number</label>
                <input
                  id="card-number"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="•••• •••• •••• ••••"
                />
                {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}
              </div>
              <div className="form-row-group">
                <div className="form-row">
                  <label htmlFor="card-expiry">Expiry (MM/YY)</label>
                  <input
                    id="card-expiry"
                    type="text"
                    autoComplete="off"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                  />
                  {errors.cardExpiry && <p className="form-error">{errors.cardExpiry}</p>}
                </div>
                <div className="form-row">
                  <label htmlFor="card-cvc">CVC</label>
                  <input
                    id="card-cvc"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="•••"
                  />
                  {errors.cardCvc && <p className="form-error">{errors.cardCvc}</p>}
                </div>
              </div>
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend>Special instructions</legend>
          <div className="form-row">
            <label htmlFor="instructions">Allergies, packaging preferences, anything else we should know</label>
            <textarea
              id="instructions"
              rows={4}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>
        </fieldset>

        <button type="submit" className="btn btn-primary">
          Place order
        </button>
      </form>
    </div>
  )
}
