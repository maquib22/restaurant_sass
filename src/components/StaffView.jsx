import EmptyState from './EmptyState.jsx';
import OrderCard from './OrderCard.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import QueueStat from './QueueStat.jsx';

export default function StaffView({ orders, billTotal, onServe, onCloseBill, restaurant }) {
  const readyCount = orders.filter((order) => order.status === 'Ready').length;

  return (
    <section className="mx-auto max-w-[1320px] px-[18px] pt-[35px] pb-[88px] max-[390px]:px-[14px] min-[761px]:px-[36px] min-[761px]:pt-[56px] min-[761px]:pb-[100px] min-[1101px]:px-[58px]">
      <div className="mb-[21px] flex items-start justify-between gap-[10px] min-[761px]:mb-[30px] min-[761px]:items-center min-[761px]:gap-[30px]">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]"><span className="inline-block h-[7px] w-[7px] rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> FLOOR TEAM</div><h1 className="mt-3 mb-[9px] font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-[14px] min-[761px]:text-[48px]">Ready when <em className="font-normal text-[#486c52]">you are.</em></h1><p className="m-0 max-w-[650px] text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">See what’s coming out of the kitchen and mark each round served.</p></div>
        <QueueStat count={readyCount}>READY TO<br/>SERVE</QueueStat>
      </div>
      <div className="mb-8 flex items-center gap-[9px] rounded-lg border border-[#e6e9e0] bg-[#eef0e9] p-[19px] min-[761px]:gap-[18px]"><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">TABLE {restaurant.table.id} · SHARED SESSION</span><h2 className="mt-[5px] mb-0 font-display text-[23px] font-normal">Guest bill</h2></div><strong className="ml-auto text-[20px]">{formatCurrency(billTotal, restaurant)}</strong><button className="rounded-[5px] border border-[#d8ded4] bg-[#f7f8f4] px-[14px] py-[11px] text-[11px] font-semibold text-[#4e6753]" onClick={onCloseBill}>Close bill</button></div>
      <div className="mb-[15px] flex items-end justify-between"><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">SERVICE QUEUE</span><h2 className="mt-[5px] mb-0 font-display text-[26px] font-normal tracking-[-.3px]">Orders to serve</h2></div><span className="pb-1 text-[12px] text-[#9a9b93]">{readyCount} ready</span></div>
      {orders.length === 0 ? <EmptyState title="No rounds to serve" text={`Orders from Table ${restaurant.table.id} will show up here.`}/> : (
        <div className="grid grid-cols-1 gap-[13px] min-[761px]:grid-cols-2">{orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onServe(order.id)} actionLabel="Mark as served" disabled={order.status !== 'Ready' && order.status !== 'Served'} doneLabel="Served"/>)}</div>
      )}
    </section>
  );
}
