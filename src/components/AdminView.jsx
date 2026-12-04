import Icon from './Icon.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

export default function AdminView({ menu, onToggleAvailability, onStockChange, onAddDish, restaurant }) {
  return (
    <section className="content ops-view">
      <div className="welcome-row ops-heading">
        <div><div className="eyebrow">RESTAURANT SETTINGS</div><h1>Menu <em>setup.</em></h1><p className="subheading">Keep your dishes, prices, and availability up to date.</p></div>
        <button className="primary-button admin-add" onClick={onAddDish}><Icon name="plus" size={16}/> Add a dish</button>
      </div>
      <div className="admin-note"><span>ⓘ</span> Changes here update this demo menu immediately. Database sync will be added with the backend.</div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>DISH</th><th>CATEGORY</th><th>PRICE</th><th>STOCK LEFT</th><th>AVAILABILITY</th></tr></thead>
          <tbody>{menu.map((item) => (
            <tr key={item.id}>
              <td><div className="admin-dish"><span>{item.emoji}</span><div><strong>{item.name}</strong><small>{item.description}</small></div></div></td>
              <td><span className="admin-category">{item.category}</span></td>
              <td className="admin-price">{formatCurrency(item.price, restaurant)}</td>
              <td><label className="stock-control"><input type="number" min="0" step="1" value={item.stockRemaining} onChange={(event) => onStockChange(item.id, event.target.value)} aria-label={`Stock left for ${item.name}`}/><span>left</span></label></td>
              <td><button className={`availability ${isItemAvailable(item) ? 'is-available' : ''}`} onClick={() => onToggleAvailability(item.id)} disabled={getStockRemaining(item) === 0}><span/>{getStockRemaining(item) === 0 ? 'Sold out' : item.available ? 'Available' : 'Paused'}</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
