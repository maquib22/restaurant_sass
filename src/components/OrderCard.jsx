import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';
const statusClass = {
  New: 'bg-[#f8eee5] text-[#bd7c43]',
  Preparing: 'bg-[#f8f0da] text-[#b18a36]',
  Ready: 'bg-[#eaf1e6] text-[#568058]',
  Served: 'bg-[#eeefeb] text-[#74776e]',
};

export default function OrderCard({ order, restaurant, tableLabel, customer = false, onAdvance, actionLabel, disabled = false, doneLabel = 'Served' }) {
  const total = order.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <article className={`min-w-0 rounded-lg border border-[#ebe9e3] bg-white px-4 py-3.5 ${order.status === 'Served' ? 'opacity-70' : ''}`}>
      <div className="flex items-center justify-between border-b border-[#f0efeb] pb-2.75">
        <div><span className="text-[11px] font-bold text-[#3c5944]">{order.id}</span><span className="ml-2.25 text-[8px] tracking-[.7px] text-[#989991]">ROUND {order.round}</span></div>
        <span className={`flex items-center gap-1.25 rounded-full px-2 py-1.25 text-[9px] ${statusClass[order.status] || ''}`}><i className="h-1.25 w-1.25 rounded-full bg-current"/> {order.status}</span>
      </div>
      <div className="py-2.5">
        {order.items.map((item, index) => (
          <div className="my-1.5 flex justify-between gap-2.5 text-[10px] text-[#6e7068]" key={`${item.name}-${index}`}>
            <span><b className="text-[#33362f]">{item.quantity}×</b> {item.name}</span><strong className="whitespace-nowrap text-[#44463f]">{formatCurrency(item.price * item.quantity, restaurant)}</strong>
          </div>
        ))}
      </div>
      <div className="flex min-h-7.25 items-center justify-between border-t border-[#f0efeb] pt-2.5 text-[9px] text-[#92938b]">
        <span className="flex items-center gap-1.25">{customer ? <><Icon name="clock" size={14}/>{order.time}</> : `${tableLabel} · ${order.time}`}</span>
        {customer ? <span className="text-[11px] font-semibold text-[#373a33]">{formatCurrency(total, restaurant)}</span> : order.status === 'Served' ? <span className="flex items-center gap-1 text-[#628269]"><Icon name="check" size={14}/>{doneLabel}</span> : <button className="flex items-center gap-1.75 rounded-[5px] border-0 bg-brand px-2.25 py-1.75 text-[9px] text-white disabled:cursor-not-allowed disabled:bg-[#f0f0ec] disabled:text-[#a4a49d]" onClick={onAdvance} disabled={disabled}>{actionLabel}<Icon name="arrow" size={14}/></button>}
      </div>
    </article>
  );
}
