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
        <div className="mt-[27px] flex min-h-[58px] items-center gap-[11px] rounded-[7px] border border-[#dce7d8] bg-[#e9efe5] px-[14px] py-[11px]"><span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full bg-[#d9e8d5] text-[#426b4a]"><Icon name="check" size={16}/></span><div><strong className="block font-serif text-[17px] font-normal text-[#3c5942]">Thanks for dining with us.</strong><small className="mt-[3px] block text-[11px] text-[#788274]">This Table {restaurant.table.id} session has been paid in test mode and is now closed.</small></div></div>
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

      <div className="mt-6 flex items-center gap-[7px] text-[11px] text-[#92938c]"><span className="text-[15px] text-[#a47d54]">✳</span> Please let our team know about any dietary requirements.</div>

      {cartCount > 0 && !sessionClosed && (
        <div className="sticky bottom-[75px] z-2 my-5 mb-[14px] flex min-h-[78px] flex-wrap items-center gap-[9px] rounded-[9px] bg-[#2f4938] p-[11px] text-white shadow-[0_9px_28px_#2b3c2d33] min-[761px]:bottom-[17px] min-[761px]:gap-[14px] min-[761px]:px-[17px] min-[761px]:py-[14px]">
          <div className="relative grid h-[42px] w-[42px] place-items-center rounded-[7px] bg-[#49644f]"><Icon name="bag" size={20}/><span className="absolute -top-[5px] -right-[5px] grid h-4 min-w-4 place-items-center rounded-full bg-[#e2ad75] text-[12px] font-bold text-[#312b22]">{cartCount}</span></div>
          <div><strong className="block text-[11px] font-semibold min-[761px]:text-[13px]">{cartCount} {cartCount === 1 ? 'item' : 'items'} in your order</strong><span className="mt-1 block text-[9px] text-[#c0c9bd] max-[390px]:hidden min-[761px]:text-[11px]">Added to your table’s bill</span></div>
          <div className="ml-auto pr-2 text-[12px] font-semibold min-[761px]:text-[16px]">{formatCurrency(cartTotal, restaurant)}</div>
          <button className="inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-[6px] border-0 bg-[#e8c39f] px-[10px] py-[11px] text-[10px] font-semibold text-[#322f28] hover:bg-[#f0d2b4] disabled:cursor-not-allowed disabled:opacity-55 max-[390px]:px-2 max-[390px]:py-[10px] max-[390px]:text-[9px] min-[761px]:px-4 min-[761px]:py-[13px] min-[761px]:text-[12px]" onClick={placeOrder} disabled={unavailableCartItems.length > 0}>{unavailableCartItems.length ? 'Check your cart' : <>Send to kitchen <Icon name="arrow" size={16}/></>}</button>
          {unavailableCartItems.length > 0 && <div className="ml-[49px] mr-[3px] mb-[2px] basis-full text-[11px] text-[#f5d9c1]">Some dishes no longer have enough stock. <button className="border-0 bg-transparent pl-[3px] text-[11px] text-[#f0c494] underline" onClick={removeUnavailableFromCart}>Update cart</button></div>}
        </div>
      )}

      <section className="mt-[52px] scroll-mt-5 border-t border-border pt-[30px]" id="orders" aria-labelledby="customer-orders-title">
        {orders.length > 0 ? (
          <>
          <div className="section-heading compact"><div><span className="section-kicker">AT YOUR TABLE</span><h2 id="customer-orders-title">Your orders</h2></div><span className="menu-count">{orders.length} rounds</span></div>
          {orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} customer/>)}
          <div className="mt-[14px] flex items-center gap-2 rounded-[7px] bg-[#eeeee8] p-4 text-[12px] text-[#75766f] min-[761px]:gap-[15px]"><span>Current shared bill</span><strong className="text-[15px] text-[#343731]">{formatCurrency(billTotal, restaurant)}</strong><button className="ml-auto flex items-center gap-[6px] border-0 bg-transparent text-[12px] font-semibold text-[#44614b] disabled:cursor-not-allowed disabled:text-[#92938b]" onClick={onCheckout} disabled={sessionClosed || !allOrdersServed || billTotal <= 0}>{sessionClosed ? 'Paid' : allOrdersServed ? <>Pay bill <Icon name="arrow" size={15}/></> : 'Pay after serving'}</button></div>
          {!sessionClosed && !allOrdersServed && <p className="mt-2 mb-0 text-right text-[11px] text-[#999a92]">Your bill is ready to pay once every round has been served.</p>}
          </>
        ) : <><h2 id="customer-orders-title">Your orders</h2><p>You haven't placed any orders yet.</p></>}
      </section>
      <CustomerFooter restaurant={restaurant} />
      <CustomerNavigation className="fixed inset-x-0 bottom-0 z-4 justify-around gap-0 border-t border-[#e7e5df] bg-[#fbfaf7] px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:min-h-11 [&_a]:flex-1 [&_a]:items-center [&_a]:justify-center [&_a]:text-sm min-[761px]:hidden" />
    </section>
  );
}
