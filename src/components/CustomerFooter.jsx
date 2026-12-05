import CustomerNavigation from './CustomerNavigation.jsx';

export default function CustomerFooter({ restaurant }) {
  return (
    <footer className="mt-8 flex flex-col items-start gap-4 border-t border-[#e7e5df] py-[22px] text-xs text-[#686a63] min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between">
      <span>{restaurant.name} · Table {restaurant.table.id}</span>
      <CustomerNavigation />
    </footer>
  );
}
