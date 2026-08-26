import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { getInvoiceById } from '../utils/invoice';
import { formatCurrency } from '../utils/format';
import { formatLongDate } from '../utils/dateUtils';

export function InvoicePage() {
  const { orderId } = useParams();
  const invoice = orderId ? getInvoiceById(orderId) : null;

  usePageTitle(invoice ? `Order confirmation ${invoice.orderId}` : 'Order not found');

  if (!invoice) {
    return <Navigate to="/menu" replace />;
  }

  const placedAtLabel = new Date(invoice.placedAt).toLocaleString('en-US', {
    dateStyle: 'long',
    timeStyle: 'short',
  });

  return (
    <>
      <div className="page-header">
        <h1>Thank you, your order is confirmed</h1>
        <p>
          A copy of this invoice is saved on this device. Please save or print it for your records — it will also be
          available to Homestead Catering when you arrive for pickup.
        </p>
      </div>

      <div className="invoice-box">
        <h2>Invoice {invoice.orderId}</h2>
        <p>Placed {placedAtLabel}</p>

        <h3>Pickup details</h3>
        <p>
          {formatLongDate(invoice.pickupDate)}, {invoice.pickupWindow}
        </p>

        <h3>Contact</h3>
        <p>
          {invoice.customerName}
          <br />
          {invoice.phone}
          <br />
          {invoice.email}
        </p>

        <h3>Payment</h3>
        <p>{invoice.paymentMethod}</p>

        {invoice.specialInstructions && (
          <>
            <h3>Special instructions</h3>
            <p>{invoice.specialInstructions}</p>
          </>
        )}

        <h3>Order items</h3>
        <table>
          <caption className="visually-hidden">Items on this invoice</caption>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Quantity</th>
              <th scope="col">Unit price</th>
              <th scope="col">Line total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.lines.map((line) => (
              <tr key={line.itemId}>
                <th scope="row" style={{ fontWeight: 600 }}>
                  {line.name}
                </th>
                <td>{line.quantity}</td>
                <td>{formatCurrency(line.unitPrice)}</td>
                <td>{formatCurrency(line.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p>
          <strong>Total portions:</strong> {invoice.totalPortions}
        </p>
        <p>
          <strong>Total due at pickup:</strong> {formatCurrency(invoice.subtotal)}
        </p>

        <div className="no-print" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
          <button type="button" className="button button-secondary" onClick={() => window.print()}>
            Print or save this invoice
          </button>
          <Link to="/menu" className="button button-primary">
            Start a new order
          </Link>
        </div>
      </div>
    </>
  );
}
