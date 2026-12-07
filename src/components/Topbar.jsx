import CustomerNavigation from './CustomerNavigation.jsx';

export default function Topbar({ role, restaurant }) {
  const titles = { customer: 'Menu', kitchen: 'Kitchen display', staff: 'Floor team', admin: 'Menu setup' };

  return (
    <header className="flex h-15 items-center border-b border-border bg-[#fbfaf7] px-4.25 min-[761px]:h-17.5 min-[761px]:px-8 min-[1101px]:px-12 print:hidden">
      <div className="text-[20px] font-bold tracking-[-1px] text-[#30332d] min-[761px]:hidden">gather<span className="text-[#cf8058]">.</span></div>
      <div className="ml-4 flex items-center gap-1.5 text-[11px] text-[#94958d] min-[761px]:ml-0 min-[761px]:gap-2.75 min-[761px]:text-[13px]"><span className="hidden min-[761px]:inline">{restaurant.name}</span><span className="hidden text-[#c6c5bf] min-[761px]:inline">/</span><strong className="font-semibold text-[#464841]">{titles[role]}</strong></div>
      {role === 'customer' && <CustomerNavigation className="ml-8 hidden min-[761px]:flex" />}
      <div className="ml-auto flex items-center gap-2.25 min-[761px]:gap-3.75">
        <span className="flex items-center gap-1.75 rounded-[20px] border border-[#e4eae1] bg-[#edf2eb] px-2.25 py-1.75 text-[10px] text-[#627362] min-[761px]:px-3 min-[761px]:py-2 min-[761px]:text-[12px]"><span className="inline-block h-1.75 w-1.75 rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> Service is live</span>
        <div className="grid h-6.75 w-6.75 place-items-center rounded-full bg-[#d6dfd3] text-[8px] font-bold text-[#365843]">AK</div>
      </div>
    </header>
  );
}
