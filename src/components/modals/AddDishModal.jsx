import { useReduxState } from '../../store/useReduxState.js';
import Icon from '../Icon.jsx';
import { modalBackdrop, modalPanel, modalHeader, modalTitle, modalClose, modalSubmit } from '../../assets/styles/modalStyles.js';

const labelStyle = 'mb-3.5 grid gap-1.75 text-[12px] text-[#666960]';
const inputStyle = 'h-10.5 min-w-0 rounded-[5px] border border-[#e4e2dc] bg-white px-2.5 text-[13px] text-[#33352f]';

const categories = ['Small plates', 'Mains', 'Desserts', 'Drinks'];

export default function AddDishModal({ onClose, onSave, restaurant }) {
  const [draft, setDraft] = useReduxState('dish.draft', { name: '', price: '', category: 'Mains', description: '', stockRemaining: '10' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.price) return;
    onSave({ ...draft, id: Date.now(), price: Number(draft.price), stockRemaining: Number(draft.stockRemaining), emoji: '🍽️', tag: '', available: true });
    onClose();
  };

  return (
    <div className={modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <form className={modalPanel} onSubmit={handleSubmit}>
        <div className={modalHeader}><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">MENU EDITOR</span><h2 className={modalTitle}>Add a dish</h2></div><button type="button" className={modalClose} onClick={onClose} aria-label="Close">×</button></div>
        <label className={labelStyle}>Dish name<input className={inputStyle} autoFocus value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="e.g. Roasted pumpkin salad" required/></label>
        <div className="grid grid-cols-2 gap-2 min-[761px]:gap-3">
          <label className={labelStyle}>Price ({restaurant.currency})<input className={inputStyle} type="number" min="1" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="450" required/></label>
          <label className={labelStyle}>Category<select className={inputStyle} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
        </div>
        <label className={labelStyle}>Opening stock<input className={inputStyle} type="number" min="0" step="1" value={draft.stockRemaining} onChange={(event) => setDraft({ ...draft, stockRemaining: event.target.value })} required/></label>
        <label className={labelStyle}>Description<input className={inputStyle} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="A short description"/></label>
        <button className={modalSubmit} type="submit">Add to menu <Icon name="arrow" size={16}/></button>
      </form>
    </div>
  );
}
