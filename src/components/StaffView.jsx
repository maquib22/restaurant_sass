import EmptyState from './EmptyState.jsx';
import OrderCard from './OrderCard.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import QueueStat from './QueueStat.jsx';

export default function StaffView({ orders, billTotal, onServe, onCloseBill, restaurant }) {
  const readyCount = orders.filter((order) => order.status === 'Ready').length;

  return (
    <section className="content ops-view">
      <div className="welcome-row ops-heading">
        <div><div className="eyebrow"><span className="live-dot"/> FLOOR TEAM</div><h1>Ready when <em>you are.</em></h1><p className="subheading">See what’s coming out of the kitchen and mark each round served.</p></div>
        <QueueStat count={readyCount}>READY TO<br/>SERVE</QueueStat>
      </div>
      <div className="mb-8 flex items-center gap-[9px] rounded-lg border border-[#e6e9e0] bg-[#eef0e9] p-[19px] min-[761px]:gap-[18px]"><div><span className="section-kicker">TABLE {restaurant.table.id} · SHARED SESSION</span><h2 className="mt-[5px] mb-0 font-display text-[23px] font-normal">Guest bill</h2></div><strong className="ml-auto text-[20px]">{formatCurrency(billTotal, restaurant)}</strong><button className="rounded-[5px] border border-[#d8ded4] bg-[#f7f8f4] px-[14px] py-[11px] text-[11px] font-semibold text-[#4e6753]" onClick={onCloseBill}>Close bill</button></div>
      <div className="section-heading compact"><div><span className="section-kicker">SERVICE QUEUE</span><h2>Orders to serve</h2></div><span className="menu-count">{readyCount} ready</span></div>
      {orders.length === 0 ? <EmptyState title="No rounds to serve" text={`Orders from Table ${restaurant.table.id} will show up here.`}/> : (
        <div className="grid grid-cols-1 gap-[13px] min-[761px]:grid-cols-2">{orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onServe(order.id)} actionLabel="Mark as served" disabled={order.status !== 'Ready' && order.status !== 'Served'} doneLabel="Served"/>)}</div>
      )}
    </section>
  );
}
