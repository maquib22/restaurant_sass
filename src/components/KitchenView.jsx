import EmptyState from './EmptyState.jsx';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';
import QueueStat from './QueueStat.jsx';

export default function KitchenView({ orders, activeOrders, onAdvance, restaurant }) {
  const count = (status) => orders.filter((order) => order.status === status).length;

  return (
    <section className="mx-auto max-w-[1320px] px-[18px] pt-[35px] pb-[88px] max-[390px]:px-[14px] min-[761px]:px-[36px] min-[761px]:pt-[56px] min-[761px]:pb-[100px] min-[1101px]:px-[58px]">
      <div className="mb-[21px] flex items-start justify-between gap-[10px] min-[761px]:mb-[30px] min-[761px]:items-center min-[761px]:gap-[30px]">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]"><span className="inline-block h-[7px] w-[7px] rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> LIVE ORDER QUEUE</div><h1 className="mt-3 mb-[9px] font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-[14px] min-[761px]:text-[48px]">Kitchen <em className="font-normal text-[#486c52]">display.</em></h1><p className="m-0 max-w-[650px] text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">Keep the line moving. Orders update as soon as the table sends a new round.</p></div>
        <QueueStat count={activeOrders.length}>ACTIVE<br/>ORDERS</QueueStat>
      </div>
      <div className="mb-4.25 flex flex-wrap items-center gap-3 rounded-[7px] bg-[#efeee8] px-[17px] py-[14px] text-[10px] text-[#686a63] min-[761px]:flex-nowrap min-[761px]:gap-[22px] min-[761px]:text-[12px] [&_b]:text-[#363931]">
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
