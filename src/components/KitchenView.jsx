import EmptyState from './EmptyState.jsx';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';
import QueueStat from './QueueStat.jsx';

export default function KitchenView({ orders, activeOrders, onAdvance, restaurant }) {
  const count = (status) => orders.filter((order) => order.status === status).length;

  return (
    <section className="content ops-view">
      <div className="welcome-row ops-heading">
        <div><div className="eyebrow"><span className="live-dot"/> LIVE ORDER QUEUE</div><h1>Kitchen <em>display.</em></h1><p className="subheading">Keep the line moving. Orders update as soon as the table sends a new round.</p></div>
        <QueueStat count={activeOrders.length}>ACTIVE<br/>ORDERS</QueueStat>
      </div>
      <div className="mb-[17px] flex flex-wrap items-center gap-3 rounded-[7px] bg-[#efeee8] px-[17px] py-[14px] text-[10px] text-[#686a63] min-[761px]:flex-nowrap min-[761px]:gap-[22px] min-[761px]:text-[12px] [&_b]:text-[#363931]">
        <span className="flex items-center gap-1 min-[761px]:gap-[6px]"><i className="h-[7px] w-[7px] rounded-full bg-[#cf8a55]"/> New <b>{count('New')}</b></span>
        <span className="flex items-center gap-1 min-[761px]:gap-[6px]"><i className="h-[7px] w-[7px] rounded-full bg-[#d3ac54]"/> Preparing <b>{count('Preparing')}</b></span>
        <span className="flex items-center gap-1 min-[761px]:gap-[6px]"><i className="h-[7px] w-[7px] rounded-full bg-[#6b9c70]"/> Ready <b>{count('Ready')}</b></span>
        <span className="ml-auto hidden items-center gap-[6px] text-[#97988f] min-[761px]:flex"><Icon name="clock" size={15}/> Updates in real time</span>
      </div>
      {activeOrders.length === 0 ? <EmptyState title="No orders yet" text="New table orders will appear here."/> : (
        <div className="grid grid-cols-1 gap-[13px] min-[761px]:grid-cols-2">{activeOrders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onAdvance(order.id, order.status === 'New' ? 'Preparing' : 'Ready')} actionLabel={order.status === 'New' ? 'Start preparing' : 'Mark ready'}/>)}</div>
      )}
    </section>
  );
}
