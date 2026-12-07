import EmptyState from './EmptyState.jsx';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';
import QueueStat from './QueueStat.jsx';

export default function KitchenView({ orders, activeOrders, onAdvance, restaurant }) {
  const count = (status) => orders.filter((order) => order.status === status).length;

  return (
    <section className="mx-auto max-w-330 px-4.5 pt-8.75 pb-22 max-[390px]:px-3.5 min-[761px]:px-9 min-[761px]:pt-14 min-[761px]:pb-25 min-[1101px]:px-14.5">
      <div className="mb-5.25 flex items-start justify-between gap-2.5 min-[761px]:mb-7.5 min-[761px]:items-center min-[761px]:gap-7.5">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]"><span className="inline-block h-1.75 w-1.75 rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> LIVE ORDER QUEUE</div><h1 className="mt-3 mb-2.25 font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-3.5 min-[761px]:text-[48px]">Kitchen <em className="font-normal text-[#486c52]">display.</em></h1><p className="m-0 max-w-162.5 text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">Keep the line moving. Orders update as soon as the table sends a new round.</p></div>
        <QueueStat count={activeOrders.length}>ACTIVE<br/>ORDERS</QueueStat>
      </div>
      <div className="mb-4.25 flex flex-wrap items-center gap-3 rounded-[7px] bg-[#efeee8] px-4.25 py-3.5 text-[10px] text-[#686a63] min-[761px]:flex-nowrap min-[761px]:gap-5.5 min-[761px]:text-[12px] [&_b]:text-[#363931]">
        <span className="flex items-center gap-1 min-[761px]:gap-1.5"><i className="h-1.75 w-1.75 rounded-full bg-[#cf8a55]"/> New <b>{count('New')}</b></span>
        <span className="flex items-center gap-1 min-[761px]:gap-1.5"><i className="h-1.75 w-1.75 rounded-full bg-[#d3ac54]"/> Preparing <b>{count('Preparing')}</b></span>
        <span className="flex items-center gap-1 min-[761px]:gap-1.5"><i className="h-1.75 w-1.75 rounded-full bg-[#6b9c70]"/> Ready <b>{count('Ready')}</b></span>
        <span className="ml-auto hidden items-center gap-1.5 text-[#97988f] min-[761px]:flex"><Icon name="clock" size={15}/> Updates in real time</span>
      </div>
      {activeOrders.length === 0 ? <EmptyState title="No orders yet" text="New table orders will appear here."/> : (
        <div className="grid grid-cols-1 gap-3.25 min-[761px]:grid-cols-2">{activeOrders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onAdvance(order.id, order.status === 'New' ? 'Preparing' : 'Ready')} actionLabel={order.status === 'New' ? 'Start preparing' : 'Mark ready'}/>)}</div>
      )}
    </section>
  );
}
