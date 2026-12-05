import { useMemo, useState } from 'react';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';
import CustomerFooter from './CustomerFooter.jsx';
import CustomerNavigation from './CustomerNavigation.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

const categories = ['All', 'Small plates', 'Mains', 'Desserts', 'Drinks'];
const dishBackgrounds = [
  'bg-[linear-gradient(135deg,#e9e0d1,#e6e8d9)]',
  'bg-[linear-gradient(135deg,#e3e8d9,#d5dfcf)]',
  'bg-[linear-gradient(135deg,#eaded0,#e8d8ce)]',
  'bg-[linear-gradient(135deg,#ece4d2,#d9e2d6)]',
  'bg-[linear-gradient(135deg,#e2e5d9,#eee0ce)]',
];

export default function CustomerView({ menu, cart, orders, cartCount, cartTotal, billTotal, updateCart, placeOrder, unavailableCartItems, removeUnavailableFromCart, sessionClosed, onCheckout, allOrdersServed, restaurant }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const filteredMenu = useMemo(() => menu.filter((item) => (category === 'All' || item.category === category) && item.name.toLowerCase().includes(search.toLowerCase())), [menu, category, search]);

  return (
    <section className="content customer-view">
      <div className="welcome-row">
        <div>
          <div className="eyebrow"><span className="live-dot"/> TABLE {restaurant.table.id} <span className="eyebrow-sep">·</span> {restaurant.serviceLabel.toUpperCase()}</div>
          <h1>Good food, <em>good company.</em></h1>
          <p className="subheading">Welcome to {restaurant.name}. Browse the menu and add dishes to your table’s order.</p>
        </div>
        <div className="table-number"><span>YOUR TABLE</span><strong>{restaurant.table.id}</strong></div>
      </div>

      {sessionClosed ? (
        <div className="session-closed-banner"><span><Icon name="check" size={16}/></span><div><strong>Thanks for dining with us.</strong><small>This Table {restaurant.table.id} session has been paid in test mode and is now closed.</small></div></div>
      ) : (
        <div className="notice-strip"><span className="notice-icon">✦</span><span>Everything is made fresh to order.</span><span className="notice-right">Have an allergy? Just ask our team.</span></div>
      )}

      <div className="mt-[34px] flex scroll-mt-5 flex-col items-stretch justify-between gap-5 min-[761px]:flex-row min-[761px]:items-center" id="menu">
        <div className="flex flex-wrap gap-[5px]">{categories.map((item) => <button key={item} className={`rounded-[20px] border border-transparent px-3 py-[9px] text-[11px] min-[761px]:px-[15px] min-[761px]:text-[12px] ${category === item ? 'bg-brand text-white' : 'bg-transparent text-[#82837c] hover:bg-[#eeede7] hover:text-[#4e5149]'}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <label className="flex h-10 w-full items-center gap-[6px] rounded-[6px] border border-[#e4e2dc] bg-[#fbfaf7] px-[9px] text-[#898a82] min-[761px]:w-[190px]"><span className="-rotate-[15deg] text-[20px] leading-none">⌕</span><input className="w-full border-0 bg-transparent text-[12px] text-ink outline-none placeholder:text-[#aaa9a2]" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a dish" aria-label="Find a dish"/></label>
      </div>

      <div className="section-heading">
        <div><span className="section-kicker">FROM OUR KITCHEN</span><h2>{category === 'All' ? 'The menu' : category}</h2></div>
        <span className="menu-count">{filteredMenu.filter(isItemAvailable).length} dishes</span>
      </div>

      <div className="grid grid-cols-1 gap-[14px] min-[761px]:grid-cols-2 min-[761px]:gap-[18px] min-[1101px]:grid-cols-3">
        {filteredMenu.map((item) => (
          <article className="overflow-hidden rounded-[9px] border border-[#eeece6] bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:shadow-[0_7px_20px_#373a3010]" key={item.id}>
            <div className={`relative grid h-[165px] place-items-center overflow-hidden max-[390px]:h-[145px] min-[761px]:h-[140px] min-[1101px]:h-[150px] before:absolute before:h-[160px] before:w-[160px] before:rounded-full before:border before:content-[''] after:absolute after:h-[115px] after:w-[115px] after:rounded-full after:border after:border-[#ffffff70] after:content-[''] ${isItemAvailable(item) ? 'before:border-[#ffffff66]' : 'before:border-[#ffffff30]'} ${dishBackgrounds[item.id % 5] || 'bg-[linear-gradient(135deg,#eee5d4,#e5ddc8)]'}`}>
              <span className="z-[1] text-[58px] drop-shadow-[0_5px_6px_#37312625]">{item.emoji}</span>
              {item.tag && <span className="absolute top-[10px] left-[10px] z-[1] rounded-[20px] border border-[#ffffff9c] bg-[#ffffffdb] px-[9px] py-[6px] text-[10px] text-[#696c62]">{item.tag}</span>}
              {!isItemAvailable(item) && <span className="absolute z-[2] rounded bg-[#292b27b8] px-[9px] py-[6px] text-[12px] text-white">{getStockRemaining(item) === 0 ? 'Sold out' : 'Unavailable'}</span>}
            </div>
            <div className="p-[15px] min-[761px]:p-4">
              <div className="flex items-start justify-between gap-[7px]"><h3 className="m-0 font-display text-[18px] leading-[1.28] font-normal">{item.name}</h3><strong className="mt-[2px] whitespace-nowrap text-[13px] font-semibold">{formatCurrency(item.price, restaurant)}</strong></div>
              <p className="mt-[9px] mb-[14px] text-[12px] leading-[1.6] text-[#8d8e87] min-[761px]:min-h-[38px]">{item.description}</p>
              <div className="flex min-h-[34px] justify-end border-t border-[#f0efeb] pt-[9px]">
                {sessionClosed ? <span className="text-[12px] text-[#a1a19a] min-[761px]:text-[11px]">Session closed</span> : isItemAvailable(item) ? (
                  cart[item.id] ? (
                    <div className="flex items-center gap-[10px] rounded-[5px] border border-[#dfe6dd] bg-[#f7faf5] px-2 py-[5px] text-[12px] font-semibold text-[#42654d] [&_button]:grid [&_button]:place-items-center [&_button]:border-0 [&_button]:bg-transparent [&_button]:p-[3px] [&_button]:text-[#42654d] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-40">
                      <button onClick={() => updateCart(item.id, -1)} aria-label={`Remove one ${item.name}`}><Icon name="minus" size={14}/></button>
                      <span className="min-w-[9px] text-center">{cart[item.id]}</span>
                      <button onClick={() => updateCart(item.id, 1)} disabled={cart[item.id] >= getStockRemaining(item)} aria-label={`Add one ${item.name}`}><Icon name="plus" size={14}/></button>
                    </div>
                  ) : <button className="flex items-center gap-[5px] rounded-[5px] border border-[#dfe6dd] bg-[#f7faf5] px-[11px] py-[7px] text-[12px] font-semibold text-[#42654d] hover:bg-[#edf3ea] min-[761px]:text-[11px]" onClick={() => updateCart(item.id, 1)}><Icon name="plus" size={15}/> Add</button>
                ) : <span className="text-[12px] text-[#a1a19a] min-[761px]:text-[11px]">Unavailable right now</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="service-footnote"><span>✳</span> Please let our team know about any dietary requirements.</div>

      {cartCount > 0 && !sessionClosed && (
        <div className="cart-dock">
          <div className="cart-dock-icon"><Icon name="bag" size={20}/><span>{cartCount}</span></div>
          <div className="cart-dock-copy"><strong>{cartCount} {cartCount === 1 ? 'item' : 'items'} in your order</strong><span>Added to your table’s bill</span></div>
          <div className="cart-dock-total">{formatCurrency(cartTotal, restaurant)}</div>
          <button className="primary-button" onClick={placeOrder} disabled={unavailableCartItems.length > 0}>{unavailableCartItems.length ? 'Check your cart' : <>Send to kitchen <Icon name="arrow" size={16}/></>}</button>
          {unavailableCartItems.length > 0 && <div className="cart-warning">Some dishes no longer have enough stock. <button onClick={removeUnavailableFromCart}>Update cart</button></div>}
        </div>
      )}

      <section className="order-history" id="orders" aria-labelledby="customer-orders-title">
        {orders.length > 0 ? (
          <>
          <div className="section-heading compact"><div><span className="section-kicker">AT YOUR TABLE</span><h2 id="customer-orders-title">Your orders</h2></div><span className="menu-count">{orders.length} rounds</span></div>
          {orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} customer/>)}
          <div className="bill-row"><span>Current shared bill</span><strong>{formatCurrency(billTotal, restaurant)}</strong><button onClick={onCheckout} disabled={sessionClosed || !allOrdersServed || billTotal <= 0}>{sessionClosed ? 'Paid' : allOrdersServed ? <>Pay bill <Icon name="arrow" size={15}/></> : 'Pay after serving'}</button></div>
          {!sessionClosed && !allOrdersServed && <p className="bill-hint">Your bill is ready to pay once every round has been served.</p>}
          </>
        ) : <><h2 id="customer-orders-title">Your orders</h2><p>You haven't placed any orders yet.</p></>}
      </section>
      <CustomerFooter restaurant={restaurant} />
      <CustomerNavigation className="fixed inset-x-0 bottom-0 z-4 justify-around gap-0 border-t border-[#e7e5df] bg-[#fbfaf7] px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:min-h-11 [&_a]:flex-1 [&_a]:items-center [&_a]:justify-center [&_a]:text-sm min-[761px]:hidden" />
    </section>
  );
}
