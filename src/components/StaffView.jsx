import EmptyState from './EmptyState.jsx';
import OrderCard from './OrderCard.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import QueueStat from './QueueStat.jsx';

export default function StaffView({ orders, billTotal, onServe, onCloseBill, restaurant }) {
  const readyCount = orders.filter((order) => order.status === 'Ready').length;

  return (
    <section className="mx-auto max-w-330 px-4.5 pt-8.75 pb-22 max-[390px]:px-3.5 min-[761px]:px-9 min-[761px]:pt-14 min-[761px]:pb-25 min-[1101px]:px-14.5">
      <div className="mb-5.25 flex items-start justify-between gap-2.5 min-[761px]:mb-7.5 min-[761px]:items-center min-[761px]:gap-7.5">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]"><span className="inline-block h-1.75 w-1.75 rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> FLOOR TEAM</div><h1 className="mt-3 mb-2.25 font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-3.5 min-[761px]:text-[48px]">Ready when <em className="font-normal text-[#486c52]">you are.</em></h1><p className="m-0 max-w-162.5 text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">See what’s coming out of the kitchen and mark each round served.</p></div>
        <QueueStat count={readyCount}>READY TO<br/>SERVE</QueueStat>
      </div>
      <div className="mb-8 flex items-center gap-2.25 rounded-lg border border-[#e6e9e0] bg-[#eef0e9] p-4.75 min-[761px]:gap-4.5"><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">TABLE {restaurant.table.id} · SHARED SESSION</span><h2 className="mt-1.25 mb-0 font-display text-[23px] font-normal">Guest bill</h2></div><strong className="ml-auto text-[20px]">{formatCurrency(billTotal, restaurant)}</strong><button className="rounded-[5px] border border-[#d8ded4] bg-[#f7f8f4] px-3.5 py-2.75 text-[11px] font-semibold text-[#4e6753]" onClick={onCloseBill}>Close bill</button></div>
      <div className="mb-3.75 flex items-end justify-between"><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">SERVICE QUEUE</span><h2 className="mt-1.25 mb-0 font-display text-[26px] font-normal tracking-[-.3px]">Orders to serve</h2></div><span className="pb-1 text-[12px] text-[#9a9b93]">{readyCount} ready</span></div>
      {orders.length === 0 ? <EmptyState title="No rounds to serve" text={`Orders from Table ${restaurant.table.id} will show up here.`}/> : (
        <div className="grid grid-cols-1 gap-3.25 min-[761px]:grid-cols-2">{orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} tableLabel={`Table ${restaurant.table.id}`} onAdvance={() => onServe(order.id)} actionLabel="Mark as served" disabled={order.status !== 'Ready' && order.status !== 'Served'} doneLabel="Served"/>)}</div>
      )}
    </section>
  );
}
