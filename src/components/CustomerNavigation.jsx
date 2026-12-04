export default function CustomerNavigation({ className = '' }) {
  return (
    <nav className={`customer-navigation ${className}`} aria-label="Customer navigation">
      <a href="#menu">Menu</a>
      <a href="#orders">Your orders</a>
    </nav>
  );
}
