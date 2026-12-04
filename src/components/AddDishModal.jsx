import { useState } from 'react';
import Icon from './Icon.jsx';

const categories = ['Small plates', 'Mains', 'Desserts', 'Drinks'];

export default function AddDishModal({ onClose, onSave, restaurant }) {
  const [draft, setDraft] = useState({ name: '', price: '', category: 'Mains', description: '', stockRemaining: '10' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.price) return;
    onSave({ ...draft, id: Date.now(), price: Number(draft.price), stockRemaining: Number(draft.stockRemaining), emoji: '🍽️', tag: '', available: true });
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <form className="menu-modal" onSubmit={handleSubmit}>
        <div className="modal-header"><div><span className="section-kicker">MENU EDITOR</span><h2>Add a dish</h2></div><button type="button" className="modal-close" onClick={onClose} aria-label="Close">×</button></div>
        <label>Dish name<input autoFocus value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="e.g. Roasted pumpkin salad" required/></label>
        <div className="modal-fields">
          <label>Price ({restaurant.currency})<input type="number" min="1" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="450" required/></label>
          <label>Category<select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
        </div>
        <label>Opening stock<input type="number" min="0" step="1" value={draft.stockRemaining} onChange={(event) => setDraft({ ...draft, stockRemaining: event.target.value })} required/></label>
        <label>Description<input value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="A short description"/></label>
        <button className="primary-button modal-submit" type="submit">Add to menu <Icon name="arrow" size={16}/></button>
      </form>
    </div>
  );
}
