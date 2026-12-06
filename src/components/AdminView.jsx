import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

export default function AdminView({ menu, onToggleAvailability, onStockChange, onAddDish, onSetupRestaurant, restaurant }) {
  return (
    <section className="mx-auto max-w-330 px-4.5 pt-8.75 pb-22 max-[390px]:px-3.5 min-[761px]:px-9 min-[761px]:pt-14 min-[761px]:pb-25 min-[1101px]:px-14.5">
      <div className="mb-5.25 flex items-start justify-between gap-2.5 min-[761px]:mb-7.5 min-[761px]:items-center min-[761px]:gap-7.5">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]">RESTAURANT SETTINGS</div><h1 className="mt-3 mb-2.25 font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-3.5 min-[761px]:text-[48px]">Menu <em className="font-normal text-[#486c52]">setup.</em></h1><p className="m-0 max-w-162.5 text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">Keep your dishes, prices, and availability up to date.</p></div>
        <button className="inline-flex items-center justify-center gap-2.5 self-center whitespace-nowrap rounded-md border-0 bg-brand p-2.5 text-[8px] font-semibold text-white hover:bg-brand-dark min-[761px]:px-4 min-[761px]:py-3.25 min-[761px]:text-[12px]" onClick={onAddDish}><Icon name="plus" size={16}/> Add a dish</button>
      </div>
      <button className="mb-4 rounded-md border border-[#d8ded4] bg-white px-4 py-3 text-sm font-semibold text-brand" onClick={onSetupRestaurant}>Restaurant setup &amp; table QR codes</button>
      <div className="mb-4.5 flex items-center gap-2 rounded-md border border-[#e9e7de] bg-[#f0eee6] px-3.75 py-3.25 text-[12px] leading-[1.45] text-[#777870]"><span className="text-[14px] text-[#9a875f]">ⓘ</span> Changes here update this demo menu immediately. Database sync will be added with the backend.</div>
      <div className="-mx-1 overflow-auto rounded-lg border border-[#e9e7e1] bg-white min-[761px]:mx-0">
        <table className="w-full min-w-195 border-collapse min-[761px]:min-w-190 [&_th]:border-b [&_th]:border-[#efeee9] [&_th]:bg-[#faf9f6] [&_th]:px-4.25 [&_th]:py-3.5 [&_th]:text-left [&_th]:text-[9px] [&_th]:font-bold [&_th]:tracking-[1px] [&_th]:text-[#999991] min-[761px]:[&_th]:text-[10px] [&_td]:border-b [&_td]:border-[#f0efeb] [&_td]:px-4.25 [&_td]:py-3.5 [&_tr:last-child_td]:border-b-0">
          <thead><tr><th>DISH</th><th>CATEGORY</th><th>PRICE</th><th>STOCK LEFT</th><th>AVAILABILITY</th></tr></thead>
          <tbody>{menu.map((item) => (
            <tr key={item.id}>
              <td><div className="flex items-center gap-2.5"><span className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-md bg-[#f1f0e9] text-[20px]">{item.emoji}</span><div><strong className="block font-display text-[14px] font-normal min-[761px]:text-[15px]">{item.name}</strong><small className="mt-1 block max-w-67.5 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] text-[#9a9b93] min-[761px]:text-[10px]">{item.description}</small></div></div></td>
              <td><span className="rounded-[14px] bg-[#f4f3ee] px-2 py-1.25 text-[10px] text-[#74766e] min-[761px]:text-[11px]">{item.category}</span></td>
              <td className="text-[10px] font-semibold min-[761px]:text-[12px]">{formatCurrency(item.price, restaurant)}</td>
              <td><label className="inline-flex items-center gap-1.75 text-[10px] text-[#85877f] min-[761px]:text-[11px]"><input className="h-8 w-17 rounded-[5px] border border-[#deded7] bg-white px-2 text-center text-inherit focus:outline-2 focus:outline-offset-1 focus:outline-[#b3cdbb] min-[761px]:h-8.5" type="number" min="0" step="1" value={item.stockRemaining} onChange={(event) => onStockChange(item.id, event.target.value)} aria-label={`Stock left for ${item.name}`}/><span>left</span></label></td>
              <td><button className={`inline-flex items-center gap-1.5 border-0 bg-transparent py-1.25 text-[10px] disabled:cursor-not-allowed disabled:opacity-80 min-[761px]:text-[11px] ${isItemAvailable(item) ? 'text-[#5f7c62]' : 'text-[#a09f97]'}`} onClick={() => onToggleAvailability(item.id)} disabled={getStockRemaining(item) === 0}><span className={`h-1.75 w-1.75 rounded-full ${isItemAvailable(item) ? 'bg-[#6b9c70]' : 'bg-[#bcbcb4]'}`}/>{getStockRemaining(item) === 0 ? 'Sold out' : item.available ? 'Available' : 'Paused'}</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
