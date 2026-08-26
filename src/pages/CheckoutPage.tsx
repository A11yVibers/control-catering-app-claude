import { useMemo, useState, type FormEvent } from 'react'
import { Navigate, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { BUSINESS } from '../data/business'
import { formatDisplayDate, parseDateInputValue, isValidOrderDate } from '../utils/date'
import { formatCurrency } from '../utils/invoice'
import { buildInvoiceLines, computeTotals, generateInvoiceNumber, saveInvoice, type Invoice } from '../utils/invoice'

interface FormState {
  name: string
  phone: string
  email: string
  paymentMethod: 'card' | 'cash'
  cardNumber: string
  cardExpiry: string
  cardCvv: string
  specialInstructions: string
}

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  paymentMethod: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: '',
  specialInstructions: '',
}

export default function CheckoutPage() {
  const { lines, pickupDate, totalPortions, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const pickupDateObj = useMemo(() => parseDateInputValue(pickupDate), [pickupDate])
  const isPortionValid = totalPortions >= BUSINESS.minPortion && totalPortions <= BUSINESS.maxPortion

  if (lines.length === 0) {
    return <Navigate to="/cart" replace />
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function validate(): boolean {
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^[\d\s()+-]{7,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!isValidOrderDate(pickupDateObj)) {
      next.pickupDate = `Pickup date must be ${BUSINESS.minLeadDays}-${BUSINESS.maxLeadDays} days from today.`
    }
    if (!isPortionValid) {
      next.portions = `Order must total between ${BUSINESS.minPortion} and ${BUSINESS.maxPortion} servings.`
    }
    if (form.paymentMethod === 'card') {
      if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s+/g, ''))) {
        next.cardNumber = 'Enter a valid card number.'
      }
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry.trim())) {
        next.cardExpiry = 'Use MM/YY format.'
      }
      if (!/^\d{3,4}$/.test(form.cardCvv.trim())) {
        next.cardCvv = 'Enter a valid CVV.'
      }
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const invoiceLines = buildInvoiceLines(lines)
    const { subtotal: sub, tax, total } = computeTotals(invoiceLines)
    const invoice: Invoice = {
      invoiceNumber: generateInvoiceNumber(),
      createdAt: new Date().toISOString(),
      pickupDate,
      customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() },
      paymentMethod: form.paymentMethod,
      cardLast4: form.paymentMethod === 'card' ? form.cardNumber.replace(/\s+/g, '').slice(-4) : undefined,
      specialInstructions: form.specialInstructions.trim(),
      lines: invoiceLines,
      totalPortions,
      subtotal: sub,
      tax,
      total,
    }
    saveInvoice(invoice)
    clearCart()
    navigate(`/invoice/${invoice.invoiceNumber}`)
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>
      <p>
        Pickup date: <strong>{formatDisplayDate(pickupDateObj)}</strong> &middot; {BUSINESS.pickupHours}{' '}
        <Link to="/cart">edit cart</Link>
      </p>
      {errors.pickupDate && <p className="form-error">{errors.pickupDate}</p>}
      {errors.portions && <p className="form-error">{errors.portions}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Contact information</legend>
          <label htmlFor="name">Full name</label>
          <input id="name" value={form.name} onChange={(e) => update('name', e.target.value)} />
          {errors.name && <p className="form-error">{errors.name}</p>}

          <label htmlFor="phone">Phone number</label>
          <input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
          {errors.phone && <p className="form-error">{errors.phone}</p>}

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </fieldset>

        <fieldset>
          <legend>Payment method</legend>
          <div className="radio-row">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                checked={form.paymentMethod === 'card'}
                onChange={() => update('paymentMethod', 'card')}
              />
              Credit / debit card
            </label>
            <label>
              <input
                type="radio"
                name="paymentMethod"
                checked={form.paymentMethod === 'cash'}
                onChange={() => update('paymentMethod', 'cash')}
              />
              Cash on pickup
            </label>
          </div>

          {form.paymentMethod === 'card' && (
            <>
              <p className="form-note">
                This is a demo site — no real payment is processed or transmitted.
              </p>
              <label htmlFor="cardNumber">Card number</label>
              <input
                id="cardNumber"
                inputMode="numeric"
                placeholder="4111 1111 1111 1111"
                value={form.cardNumber}
                onChange={(e) => update('cardNumber', e.target.value)}
              />
              {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}

              <div className="form-row">
                <div>
                  <label htmlFor="cardExpiry">Expiry (MM/YY)</label>
                  <input
                    id="cardExpiry"
                    placeholder="08/27"
                    value={form.cardExpiry}
                    onChange={(e) => update('cardExpiry', e.target.value)}
                  />
                  {errors.cardExpiry && <p className="form-error">{errors.cardExpiry}</p>}
                </div>
                <div>
                  <label htmlFor="cardCvv">CVV</label>
                  <input
                    id="cardCvv"
                    inputMode="numeric"
                    placeholder="123"
                    value={form.cardCvv}
                    onChange={(e) => update('cardCvv', e.target.value)}
                  />
                  {errors.cardCvv && <p className="form-error">{errors.cardCvv}</p>}
                </div>
              </div>
            </>
          )}
        </fieldset>

        <fieldset>
          <legend>Special instructions</legend>
          <label htmlFor="instructions">Allergies, substitutions, or other notes (optional)</label>
          <textarea
            id="instructions"
            rows={4}
            value={form.specialInstructions}
            onChange={(e) => update('specialInstructions', e.target.value)}
          />
        </fieldset>

        <div className="checkout-summary">
          <p>Total servings: {totalPortions}</p>
          <p>Subtotal: {formatCurrency(subtotal)}</p>
          <p className="form-note">Tax will be calculated on your invoice.</p>
        </div>

        <button type="submit" className="btn btn-primary" disabled={!isPortionValid}>
          Place order
        </button>
      </form>
    </div>
  )
}
