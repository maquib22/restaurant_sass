import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

export default function AdminView({ menu, onToggleAvailability, onStockChange, onAddDish, restaurant }) {
  return (
    <section className="mx-auto max-w-[1320px] px-[18px] pt-[35px] pb-[88px] max-[390px]:px-[14px] min-[761px]:px-[36px] min-[761px]:pt-[56px] min-[761px]:pb-[100px] min-[1101px]:px-[58px]">
      <div className="mb-[21px] flex items-start justify-between gap-[10px] min-[761px]:mb-[30px] min-[761px]:items-center min-[761px]:gap-[30px]">
        <div><div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]">RESTAURANT SETTINGS</div><h1 className="mt-3 mb-[9px] font-display text-[37px] leading-[1.12] font-normal tracking-[-.8px] min-[761px]:mt-[14px] min-[761px]:text-[48px]">Menu <em className="font-normal text-[#486c52]">setup.</em></h1><p className="m-0 max-w-[650px] text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">Keep your dishes, prices, and availability up to date.</p></div>
        <button className="inline-flex items-center justify-center gap-[10px] self-center whitespace-nowrap rounded-[6px] border-0 bg-brand p-[10px] text-[8px] font-semibold text-white hover:bg-brand-dark min-[761px]:px-4 min-[761px]:py-[13px] min-[761px]:text-[12px]" onClick={onAddDish}><Icon name="plus" size={16}/> Add a dish</button>
      </div>
      <div className="mb-[18px] flex items-center gap-2 rounded-[6px] border border-[#e9e7de] bg-[#f0eee6] px-[15px] py-[13px] text-[12px] leading-[1.45] text-[#777870]"><span className="text-[14px] text-[#9a875f]">ⓘ</span> Changes here update this demo menu immediately. Database sync will be added with the backend.</div>
      <div className="-mx-1 overflow-auto rounded-lg border border-[#e9e7e1] bg-white min-[761px]:mx-0">
        <table className="w-full min-w-[780px] border-collapse min-[761px]:min-w-[760px] [&_th]:border-b [&_th]:border-[#efeee9] [&_th]:bg-[#faf9f6] [&_th]:px-[17px] [&_th]:py-[14px] [&_th]:text-left [&_th]:text-[9px] [&_th]:font-bold [&_th]:tracking-[1px] [&_th]:text-[#999991] min-[761px]:[&_th]:text-[10px] [&_td]:border-b [&_td]:border-[#f0efeb] [&_td]:px-[17px] [&_td]:py-[14px] [&_tr:last-child_td]:border-b-0">
          <thead><tr><th>DISH</th><th>CATEGORY</th><th>PRICE</th><th>STOCK LEFT</th><th>AVAILABILITY</th></tr></thead>
          <tbody>{menu.map((item) => (
            <tr key={item.id}>
              <td><div className="flex items-center gap-[10px]"><span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[6px] bg-[#f1f0e9] text-[20px]">{item.emoji}</span><div><strong className="block font-display text-[14px] font-normal min-[761px]:text-[15px]">{item.name}</strong><small className="mt-1 block max-w-[270px] overflow-hidden text-ellipsis whitespace-nowrap text-[9px] text-[#9a9b93] min-[761px]:text-[10px]">{item.description}</small></div></div></td>
              <td><span className="rounded-[14px] bg-[#f4f3ee] px-2 py-[5px] text-[10px] text-[#74766e] min-[761px]:text-[11px]">{item.category}</span></td>
              <td className="text-[10px] font-semibold min-[761px]:text-[12px]">{formatCurrency(item.price, restaurant)}</td>
              <td><label className="inline-flex items-center gap-[7px] text-[10px] text-[#85877f] min-[761px]:text-[11px]"><input className="h-8 w-[68px] rounded-[5px] border border-[#deded7] bg-white px-2 text-center text-inherit focus:outline-2 focus:outline-offset-1 focus:outline-[#b3cdbb] min-[761px]:h-[34px]" type="number" min="0" step="1" value={item.stockRemaining} onChange={(event) => onStockChange(item.id, event.target.value)} aria-label={`Stock left for ${item.name}`}/><span>left</span></label></td>
              <td><button className={`inline-flex items-center gap-[6px] border-0 bg-transparent py-[5px] text-[10px] disabled:cursor-not-allowed disabled:opacity-80 min-[761px]:text-[11px] ${isItemAvailable(item) ? 'text-[#5f7c62]' : 'text-[#a09f97]'}`} onClick={() => onToggleAvailability(item.id)} disabled={getStockRemaining(item) === 0}><span className={`h-[7px] w-[7px] rounded-full ${isItemAvailable(item) ? 'bg-[#6b9c70]' : 'bg-[#bcbcb4]'}`}/>{getStockRemaining(item) === 0 ? 'Sold out' : item.available ? 'Available' : 'Paused'}</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
