export default function CustomerNavigation({ className = '' }) {
  return (
    <nav className={`flex items-center gap-5 ${className}`} aria-label="Customer navigation">
      <a className="text-xs text-[#365d49] no-underline hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#b3cdbb]" href="#menu">Menu</a>
      <a className="text-xs text-[#365d49] no-underline hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#b3cdbb]" href="#orders">Your orders</a>
    </nav>
  );
}
