import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';
const statusClass = { New: 'new', Preparing: 'preparing', Ready: 'ready', Served: 'served' };

export default function OrderCard({ order, restaurant, tableLabel, customer = false, onAdvance, actionLabel, disabled = false, doneLabel = 'Served' }) {
  const total = order.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <article className={`order-card ${order.status === 'Served' ? 'order-complete' : ''}`}>
      <div className="order-card-head">
        <div><span className="order-id">{order.id}</span><span className="order-round">ROUND {order.round}</span></div>
        <span className={`order-status ${statusClass[order.status]}`}><i/> {order.status}</span>
      </div>
      <div className="order-items">
        {order.items.map((item, index) => (
          <div className="order-line" key={`${item.name}-${index}`}>
            <span><b>{item.quantity}×</b> {item.name}</span><strong>{formatCurrency(item.price * item.quantity, restaurant)}</strong>
          </div>
        ))}
      </div>
      <div className="order-card-foot">
        <span>{customer ? <><Icon name="clock" size={14}/>{order.time}</> : `${tableLabel} · ${order.time}`}</span>
        {customer ? <span className="order-total">{formatCurrency(total, restaurant)}</span> : order.status === 'Served' ? <span className="served-label"><Icon name="check" size={14}/>{doneLabel}</span> : <button className="order-action" onClick={onAdvance} disabled={disabled}>{actionLabel}<Icon name="arrow" size={14}/></button>}
      </div>
    </article>
  );
}
