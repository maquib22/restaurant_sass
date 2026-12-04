import Icon from './Icon.jsx';

export default function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon name="chef" size={24}/></span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
