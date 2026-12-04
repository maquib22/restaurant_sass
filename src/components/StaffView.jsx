import EmptyState from './EmptyState.jsx';
import OrderCard from './OrderCard.jsx';
import formatCurrency from '../utils/formatCurrency.js';

export default function StaffView({ orders, billTotal, onServe, onCloseBill, restaurant }) {
  const readyCount = orders.filter((order) => order.status === 'Ready').length;

  return (
    <section className="content ops-view">
      <div className="welcome-row ops-heading">
        <div><div className="eyebrow"><span className="live-dot"/> FLOOR TEAM</div><h1>Ready when <em>you are.</em></h1><p className="subheading">See what’s coming out of the kitchen and mark each round served.</p></div>
        <div className="queue-stat"><strong>{readyCount.toString().padStart(2, '0')}</strong><span>READY TO<br/>SERVE</span></div>
      </div>
      <div className="staff-bill-panel"><div><span className="section-kicker">TABLE {restaurant.table.id} · SHARED SESSION</span><h2>Guest bill</h2></div><strong>{formatCurrency(billTotal, restaurant)}</strong><button className="secondary-button" onClick={onCloseBill}>Close bill</button></div>
      <div className="section-heading compact staff-orders-title"><div><span className="section-kicker">SERVICE QUEUE</span><h2>Orders to serve</h2></div><span className="menu-count">{readyCount} ready</span></div>
      {orders.length === 0 ? <EmptyState title="No rounds to serve" text={`Orders from Table ${restaurant.table.id} will show up here.`}/> : (
        <div className="order-grid">{orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onServe(order.id)} actionLabel="Mark as served" disabled={order.status !== 'Ready' && order.status !== 'Served'} doneLabel="Served"/>)}</div>
      )}
    </section>
  );
}
