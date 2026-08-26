import { Link, useParams } from 'react-router-dom'
import { getInvoice } from '../utils/invoice'
import { formatDisplayDate } from '../utils/date'
import { categoryLabels } from '../data/menuData'

export default function InvoicePage() {
  const { orderId } = useParams<{ orderId: string }>()
  const invoice = orderId ? getInvoice(orderId) : undefined

  if (!invoice) {
    return (
      <div className="page">
        <p className="empty-state">We couldn&rsquo;t find that invoice on this device.</p>
        <Link to="/" className="btn">
          Back to menu
        </Link>
      </div>
    )
  }

  const placedAt = new Date(invoice.placedAt)

  return (
    <div className="page invoice-page">
      <div className="invoice-actions no-print">
        <Link to="/" className="btn">
          Back to menu
        </Link>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          Print invoice
        </button>
      </div>

      <div className="invoice">
        <header className="invoice-header">
          <div>
            <h1>Homestyle Table Catering</h1>
            <p>Order confirmation &amp; invoice</p>
          </div>
          <div className="invoice-meta">
            <p>
              <strong>Invoice #</strong> {invoice.id}
            </p>
            <p>
              <strong>Placed</strong> {placedAt.toLocaleString()}
            </p>
          </div>
        </header>

        <section className="invoice-section">
          <h2>Customer</h2>
          <p>{invoice.customer.name}</p>
          <p>{invoice.customer.email}</p>
          <p>{invoice.customer.phone}</p>
        </section>

        <section className="invoice-section">
          <h2>Pickup</h2>
          <p>{formatDisplayDate(invoice.pickupDate)}</p>
          <p>{invoice.pickupTime}</p>
        </section>

        <section className="invoice-section">
          <h2>Payment</h2>
          {invoice.payment.method === 'cash' ? (
            <p>Cash on pickup</p>
          ) : (
            <p>
              Card on pickup &mdash; {invoice.payment.cardholderName}, card ending in {invoice.payment.cardLast4}{' '}
              (exp. {invoice.payment.cardExpiry})
            </p>
          )}
        </section>

        {invoice.specialInstructions && (
          <section className="invoice-section">
            <h2>Special instructions</h2>
            <p>{invoice.specialInstructions}</p>
          </section>
        )}

        <section className="invoice-section">
          <h2>Order</h2>
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Unit price</th>
                <th>Line total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lines.map((line) => (
                <tr key={line.itemId}>
                  <td>{line.name}</td>
                  <td>{categoryLabels[line.category]}</td>
                  <td>{line.quantity}</td>
                  <td>${line.unitPrice.toFixed(2)}</td>
                  <td>${line.lineTotal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2} />
                <td>
                  <strong>{invoice.totalPortions} portions</strong>
                </td>
                <td colSpan={1} />
                <td>
                  <strong>${invoice.subtotal.toFixed(2)}</strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </section>

        <p className="invoice-footer-note">
          This invoice is saved on this device for your records. Please bring a copy or reference your invoice
          number when you arrive for pickup.
        </p>
      </div>
    </div>
  )
}
