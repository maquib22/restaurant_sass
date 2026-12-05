import Icon from '../Icon.jsx';
import formatCurrency from '../../utils/formatCurrency.js';
import { modalBackdrop, modalPanel, modalHeader, modalTitle, modalClose, modalSubmit } from '../../assets/styles/modalStyles.js';

export default function CheckoutModal({ orders, billTotal, onClose, onPay, restaurant }) {
  return (
    <div className={modalBackdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={modalPanel} role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className={modalHeader}><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">TABLE {restaurant.table.id} · TEST MODE</span><h2 className={modalTitle} id="checkout-title">Review your bill</h2></div><button type="button" className={modalClose} onClick={onClose} aria-label="Close checkout">×</button></div>
        <div className="max-h-[245px] overflow-auto border-y border-[#eeece6]">{orders.map((order) => (
          <div className="border-b border-[#f1f0eb] py-3 last:border-b-0" key={order.id}>
            <div className="mb-[7px] flex items-center justify-between"><strong className="text-[12px] text-[#485c49]">Round {order.round}</strong><span className="text-[11px] text-[#8b8d84]">{order.status}</span></div>
            {order.items.map((item, index) => <div className="flex justify-between gap-3 py-[6px] text-[12px] text-[#777970]" key={`${order.id}-${index}`}><span>{item.quantity} × {item.name}</span><b className="whitespace-nowrap font-medium text-[#4d5048]">{formatCurrency(item.quantity * item.price, restaurant)}</b></div>)}
          </div>
        ))}</div>
        <div className="flex items-center justify-between py-[15px] text-[12px] text-[#777970]"><span>Total due</span><strong className="text-[17px] text-[#33362f]">{formatCurrency(billTotal, restaurant)}</strong></div>
        <div className="mb-[13px] flex items-start gap-[9px] rounded-[6px] border border-[#e9e6db] bg-[#f1efe7] p-3 text-[#93835f]"><span className="text-[14px]">ⓘ</span><p className="m-0 text-[11px] leading-[1.55] text-[#858176]"><strong className="text-[#6c624d]">Test payment only.</strong> This demo will not charge you. A real payment gateway and server verification are not connected.</p></div>
        <button className={modalSubmit} onClick={onPay} disabled={billTotal <= 0}>Simulate successful payment <Icon name="check" size={16}/></button>
      </section>
    </div>
  );
}
