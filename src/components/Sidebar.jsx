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
    <aside className="sidebar">
      <a className="brand" href="#home" aria-label="Gather home">
        <span className="brand-mark"><Icon name="leaf" size={21}/></span>
        <span>gather<span className="brand-dot">.</span><small>TABLE SERVICE</small></span>
      </a>
      <div className="side-label">WORKSPACE</div>
      <nav className="role-nav" aria-label="App views">
        {navItems.map(({ key, label, icon }) => (
          <button key={key} className={`nav-item ${role === key ? 'selected' : ''}`} onClick={() => onRoleChange(key)}>
            <Icon name={icon}/><span>{label}</span>
            {key === 'kitchen' && activeOrderCount > 0 && <span className="nav-count">{activeOrderCount}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-spacer"/>
      <div className="table-card">
        <div className="table-card-top"><span className="live-dot"/> TABLE SESSION</div>
        <strong>Table {restaurant.table.id}</strong><span>Started at {restaurant.table.startedAt}</span>
        <div className="table-divider"/>
        <div className="table-card-bottom"><span>Current bill</span><b>{formatCurrency(billTotal, restaurant)}</b></div>
      </div>
      <div className="profile"><div className="avatar">{restaurant.name.slice(0, 2).toUpperCase()}</div><div><strong>{restaurant.name}</strong><small>Restaurant workspace</small></div><span className="profile-more">···</span></div>
    </aside>
  );
}
