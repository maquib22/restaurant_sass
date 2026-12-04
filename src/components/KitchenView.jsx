import EmptyState from './EmptyState.jsx';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';

export default function KitchenView({ orders, activeOrders, onAdvance, restaurant }) {
  const count = (status) => orders.filter((order) => order.status === status).length;

  return (
    <section className="content ops-view">
      <div className="welcome-row ops-heading">
        <div><div className="eyebrow"><span className="live-dot"/> LIVE ORDER QUEUE</div><h1>Kitchen <em>display.</em></h1><p className="subheading">Keep the line moving. Orders update as soon as the table sends a new round.</p></div>
        <div className="queue-stat"><strong>{activeOrders.length.toString().padStart(2, '0')}</strong><span>ACTIVE<br/>ORDERS</span></div>
      </div>
      <div className="ops-summary">
        <span><i className="status-dot new"/> New <b>{count('New')}</b></span>
        <span><i className="status-dot preparing"/> Preparing <b>{count('Preparing')}</b></span>
        <span><i className="status-dot ready"/> Ready <b>{count('Ready')}</b></span>
        <span className="ops-summary-time"><Icon name="clock" size={15}/> Updates in real time</span>
      </div>
      {activeOrders.length === 0 ? <EmptyState title="No orders yet" text="New table orders will appear here."/> : (
        <div className="order-grid">{activeOrders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onAdvance(order.id, order.status === 'New' ? 'Preparing' : 'Ready')} actionLabel={order.status === 'New' ? 'Start preparing' : 'Mark ready'}/>)}</div>
      )}
    </section>
  );
}
