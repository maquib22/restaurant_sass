import CustomerNavigation from './CustomerNavigation.jsx';

export default function CustomerFooter({ restaurant }) {
  return (
    <footer className="customer-footer">
      <span>{restaurant.name} · Table {restaurant.table.id}</span>
      <CustomerNavigation />
    </footer>
  );
}
