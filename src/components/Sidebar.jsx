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
    <aside className="fixed inset-x-0 bottom-0 z-3 h-15.5 border-t border-border bg-[#f9f8f4] px-2 py-1.25 min-[761px]:inset-y-0 min-[761px]:right-auto min-[761px]:flex min-[761px]:h-auto min-[761px]:w-57.5 min-[761px]:flex-col min-[761px]:border-t-0 min-[761px]:border-r min-[761px]:bg-[#f0efe9] min-[761px]:px-5 min-[761px]:pt-7.5 min-[761px]:pb-4.5 min-[1101px]:w-65 print:hidden">
      <a className="hidden items-center gap-3 px-2.5 text-[25px] leading-none font-bold tracking-[-1.4px] text-ink no-underline min-[761px]:flex" href="#home" aria-label="Gather home">
        <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-[#dfe8dc] text-brand"><Icon name="leaf" size={21}/></span>
        <span>gather<span className="text-[#cf8058]">.</span><small className="mt-1.5 block text-[8px] font-semibold tracking-[1.65px] text-[#86877f]">TABLE SERVICE</small></span>
      </a>
      <div className="mx-2.5 mt-11 mb-2.75 hidden text-[10px] font-bold tracking-[1.35px] text-[#8b8c84] min-[761px]:block">WORKSPACE</div>
      <nav className="grid h-full grid-cols-4 gap-0.5 min-[761px]:h-auto min-[761px]:grid-cols-1 min-[761px]:gap-1" aria-label="App views">
        {navItems.map(({ key, label, icon }) => (
          <button key={key} className={`flex flex-col items-center justify-center gap-0.75 rounded-md border-0 px-0.5 py-1.25 text-left text-[9px] font-medium min-[761px]:flex-row min-[761px]:justify-start min-[761px]:gap-3.25 min-[761px]:rounded-lg min-[761px]:p-3.25 min-[761px]:text-[14px] max-[760px]:[&_svg]:h-4.25 max-[760px]:[&_svg]:w-4.25 ${role === key ? 'bg-[#e0e8dd] font-semibold text-[#315c43]' : 'bg-transparent text-[#696b65] hover:bg-[#e9e8e1] hover:text-ink'}`} onClick={() => onRoleChange(key)}>
            <Icon name={icon}/><span>{label}</span>
            {key === 'kitchen' && activeOrderCount > 0 && <span className="absolute translate-x-3.75 -translate-y-2.25 rounded-[10px] bg-[#f8f7f3] px-1 py-px text-[8px] text-[#41644e] min-[761px]:static min-[761px]:ml-auto min-[761px]:translate-0 min-[761px]:px-1.75 min-[761px]:py-0.5 min-[761px]:text-[12px]">{activeOrderCount}</span>}
          </button>
        ))}
      </nav>
      <div className="hidden flex-1 min-[761px]:block"/>
      <div className="mx-1 mt-3 mb-4 hidden rounded-[10px] border border-[#dce1d7] bg-[#e6e9df] p-4 min-[761px]:block">
        <div className="flex items-center gap-1.75 text-[10px] font-bold tracking-[1.05px] text-[#687664]"><span className="inline-block h-1.75 w-1.75 rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> TABLE SESSION</div>
        <strong className="mt-2.5 mb-0.5 block font-display text-[23px] font-normal">Table {restaurant.table.id}</strong><span className="text-[12px] text-[#777c71]">Started at {restaurant.table.startedAt}</span>
        <div className="mt-3.25 mb-2.5 h-px bg-[#d3d9cd]"/>
        <div className="flex justify-between text-[12px] text-[#74776e]"><span>Current bill</span><b className="text-[13px] text-[#374c3b]">{formatCurrency(billTotal, restaurant)}</b></div>
      </div>
      <div className="hidden items-center gap-2.5 border-t border-[#e0dfd8] px-2 pt-3.25 min-[761px]:flex"><div className="grid h-7.5 w-7.5 place-items-center rounded-full bg-[#d6dfd3] text-[12px] font-bold text-[#365843]">{restaurant.name.slice(0, 2).toUpperCase()}</div><div><strong className="block text-[12px]">{restaurant.name}</strong><small className="mt-0.75 block text-[10px] text-[#878980]">Restaurant workspace</small></div><span className="ml-auto tracking-[2px] text-[#777]">···</span></div>
    </aside>
  );
}
