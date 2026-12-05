import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';

const navItems = [
  { key: 'customer', label: 'Menu', icon: 'grid' },
  { key: 'kitchen', label: 'Kitchen', icon: 'chef' },
  { key: 'staff', label: 'Floor team', icon: 'people' },
  { key: 'admin', label: 'Menu setup', icon: 'settings' },
];
export default function Sidebar({ role, onRoleChange, activeOrderCount, billTotal, restaurant }) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-[3] h-[62px] border-t border-border bg-[#f9f8f4] px-2 py-[5px] min-[761px]:inset-y-0 min-[761px]:right-auto min-[761px]:flex min-[761px]:h-auto min-[761px]:w-[230px] min-[761px]:flex-col min-[761px]:border-t-0 min-[761px]:border-r min-[761px]:bg-[#f0efe9] min-[761px]:px-5 min-[761px]:pt-[30px] min-[761px]:pb-[18px] min-[1101px]:w-[260px]">
      <a className="hidden items-center gap-3 px-[10px] text-[25px] leading-none font-bold tracking-[-1.4px] text-ink no-underline min-[761px]:flex" href="#home" aria-label="Gather home">
        <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-[#dfe8dc] text-brand"><Icon name="leaf" size={21}/></span>
        <span>gather<span className="text-[#cf8058]">.</span><small className="mt-[6px] block text-[8px] font-semibold tracking-[1.65px] text-[#86877f]">TABLE SERVICE</small></span>
      </a>
      <div className="mx-[10px] mt-11 mb-[11px] hidden text-[10px] font-bold tracking-[1.35px] text-[#8b8c84] min-[761px]:block">WORKSPACE</div>
      <nav className="grid h-full grid-cols-4 gap-[2px] min-[761px]:h-auto min-[761px]:grid-cols-1 min-[761px]:gap-1" aria-label="App views">
        {navItems.map(({ key, label, icon }) => (
          <button key={key} className={`flex flex-col items-center justify-center gap-[3px] rounded-[6px] border-0 px-[2px] py-[5px] text-left text-[9px] font-medium min-[761px]:flex-row min-[761px]:justify-start min-[761px]:gap-[13px] min-[761px]:rounded-lg min-[761px]:p-[13px] min-[761px]:text-[14px] max-[760px]:[&_svg]:h-[17px] max-[760px]:[&_svg]:w-[17px] ${role === key ? 'bg-[#e0e8dd] font-semibold text-[#315c43]' : 'bg-transparent text-[#696b65] hover:bg-[#e9e8e1] hover:text-ink'}`} onClick={() => onRoleChange(key)}>
            <Icon name={icon}/><span>{label}</span>
            {key === 'kitchen' && activeOrderCount > 0 && <span className="absolute translate-x-[15px] -translate-y-[9px] rounded-[10px] bg-[#f8f7f3] px-1 py-px text-[8px] text-[#41644e] min-[761px]:static min-[761px]:ml-auto min-[761px]:translate-0 min-[761px]:px-[7px] min-[761px]:py-[2px] min-[761px]:text-[12px]">{activeOrderCount}</span>}
          </button>
        ))}
      </nav>
      <div className="hidden flex-1 min-[761px]:block"/>
      <div className="mx-1 mt-3 mb-4 hidden rounded-[10px] border border-[#dce1d7] bg-[#e6e9df] p-4 min-[761px]:block">
        <div className="flex items-center gap-[7px] text-[10px] font-bold tracking-[1.05px] text-[#687664]"><span className="inline-block h-[7px] w-[7px] rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> TABLE SESSION</div>
        <strong className="mt-[10px] mb-[2px] block font-display text-[23px] font-normal">Table {restaurant.table.id}</strong><span className="text-[12px] text-[#777c71]">Started at {restaurant.table.startedAt}</span>
        <div className="mt-[13px] mb-[10px] h-px bg-[#d3d9cd]"/>
        <div className="flex justify-between text-[12px] text-[#74776e]"><span>Current bill</span><b className="text-[13px] text-[#374c3b]">{formatCurrency(billTotal, restaurant)}</b></div>
      </div>
      <div className="hidden items-center gap-[10px] border-t border-[#e0dfd8] px-2 pt-[13px] min-[761px]:flex"><div className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#d6dfd3] text-[12px] font-bold text-[#365843]">{restaurant.name.slice(0, 2).toUpperCase()}</div><div><strong className="block text-[12px]">{restaurant.name}</strong><small className="mt-[3px] block text-[10px] text-[#878980]">Restaurant workspace</small></div><span className="ml-auto tracking-[2px] text-[#777]">···</span></div>
    </aside>
  );
}
