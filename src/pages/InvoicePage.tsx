import { useParams, Link, Navigate } from 'react-router-dom'
import { findInvoice, formatCurrency } from '../utils/invoice'
import { formatDisplayDate, parseDateInputValue } from '../utils/date'
import { BUSINESS } from '../data/business'

export default function InvoicePage() {
  const { invoiceNumber } = useParams<{ invoiceNumber: string }>()
  const invoice = invoiceNumber ? findInvoice(invoiceNumber) : undefined

  if (!invoice) {
    return <Navigate to="/menu" replace />
  }

  return (
    <div className="page invoice-page">
      <div className="invoice-page__actions no-print">
        <Link to="/menu">&larr; Back to menu</Link>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          Print invoice
        </button>
      </div>

      <div className="invoice">
        <header className="invoice__header">
          <div>
            <h1>{BUSINESS.name}</h1>
            <p>{BUSINESS.address}</p>
            <p>{BUSINESS.phone}</p>
          </div>
          <div className="invoice__meta">
            <p>
              <strong>Invoice #</strong> {invoice.invoiceNumber}
            </p>
            <p>
              <strong>Placed</strong> {new Date(invoice.createdAt).toLocaleString('en-US')}
            </p>
            <p>
              <strong>Pickup date</strong> {formatDisplayDate(parseDateInputValue(invoice.pickupDate))}
            </p>
          </div>
        </header>

        <section className="invoice__parties">
          <div>
            <h2>Customer</h2>
            <p>{invoice.customer.name}</p>
            <p>{invoice.customer.phone}</p>
            <p>{invoice.customer.email}</p>
          </div>
          <div>
            <h2>Payment</h2>
            <p>
              {invoice.paymentMethod === 'card'
                ? `Card ending in ${invoice.cardLast4}`
                : 'Cash on pickup'}
            </p>
          </div>
        </section>

        <table className="invoice__table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Servings</th>
              <th>Price / person</th>
              <th>Line total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.lines.map((line) => (
              <tr key={line.itemId}>
                <td>{line.name}</td>
                <td>{line.quantity}</td>
                <td>{formatCurrency(line.pricePerPerson)}</td>
                <td>{formatCurrency(line.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Total servings</td>
              <td>{invoice.totalPortions}</td>
            </tr>
            <tr>
              <td colSpan={3}>Subtotal</td>
              <td>{formatCurrency(invoice.subtotal)}</td>
            </tr>
            <tr>
              <td colSpan={3}>Tax</td>
              <td>{formatCurrency(invoice.tax)}</td>
            </tr>
            <tr className="invoice__total-row">
              <td colSpan={3}>Total due at pickup</td>
              <td>{formatCurrency(invoice.total)}</td>
            </tr>
          </tfoot>
        </table>

        {invoice.specialInstructions && (
          <section>
            <h2>Special instructions</h2>
            <p>{invoice.specialInstructions}</p>
          </section>
        )}

        <p className="invoice__footer-note">
          Thank you for your order! This invoice has been saved for our records — please bring it or your
          invoice number to pickup. {BUSINESS.pickupHours}.
        </p>
      </div>
    </div>
  )
}
