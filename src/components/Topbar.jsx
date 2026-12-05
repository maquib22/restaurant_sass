import CustomerNavigation from './CustomerNavigation.jsx';

export default function Topbar({ role, restaurant }) {
  const titles = { customer: 'Menu', kitchen: 'Kitchen display', staff: 'Floor team', admin: 'Menu setup' };

  return (
    <header className="topbar">
      <div className="mobile-brand">gather<span className="brand-dot">.</span></div>
      <div className="crumb"><span>{restaurant.name}</span><span className="crumb-slash">/</span><strong>{titles[role]}</strong></div>
      {role === 'customer' && <CustomerNavigation className="ml-8 hidden min-[761px]:flex" />}
      <div className="topbar-actions">
        <span className="service-pill"><span className="live-dot"/> Service is live</span>
        <div className="avatar mini">AK</div>
      </div>
    </header>
  );
}
