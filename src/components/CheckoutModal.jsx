import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';

export default function CheckoutModal({ orders, billTotal, onClose, onPay, restaurant }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="menu-modal checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="modal-header"><div><span className="section-kicker">TABLE {restaurant.table.id} · TEST MODE</span><h2 id="checkout-title">Review your bill</h2></div><button type="button" className="modal-close" onClick={onClose} aria-label="Close checkout">×</button></div>
        <div className="checkout-rounds">{orders.map((order) => (
          <div className="checkout-round" key={order.id}>
            <div><strong>Round {order.round}</strong><span>{order.status}</span></div>
            {order.items.map((item, index) => <div className="checkout-line" key={`${order.id}-${index}`}><span>{item.quantity} × {item.name}</span><b>{formatCurrency(item.quantity * item.price, restaurant)}</b></div>)}
          </div>
        ))}</div>
        <div className="checkout-total"><span>Total due</span><strong>{formatCurrency(billTotal, restaurant)}</strong></div>
        <div className="test-payment-note"><span>ⓘ</span><p><strong>Test payment only.</strong> This demo will not charge you. A real payment gateway and server verification are not connected.</p></div>
        <button className="primary-button modal-submit" onClick={onPay} disabled={billTotal <= 0}>Simulate successful payment <Icon name="check" size={16}/></button>
      </section>
    </div>
  );
}
