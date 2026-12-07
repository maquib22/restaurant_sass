import { useMemo } from 'react';
import { useReduxState } from '../store/useReduxState.js';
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
  const [category, setCategory] = useReduxState('customer.category', 'All');
  const [search, setSearch] = useReduxState('customer.search', '');
  const filteredMenu = useMemo(() => menu.filter((item) => (category === 'All' || item.category === category) && item.name.toLowerCase().includes(search.toLowerCase())), [menu, category, search]);

  return (
    <section className="mx-auto max-w-330 px-4.5 pt-7.5 pb-25 max-[390px]:px-3.5 min-[761px]:px-9 min-[761px]:pt-11 min-[761px]:pb-25 min-[1101px]:px-14.5">
      <div className="flex items-center justify-between gap-2.5 min-[761px]:gap-7.5">
        <div>
          <div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.3px] text-[#7a8073] min-[761px]:text-[10px]"><span className="inline-block h-1.75 w-1.75 rounded-full bg-[#66a276] shadow-[0_0_0_3px_#66a27620]"/> TABLE {restaurant.table.id} <span className="text-[#c5c2b9]">·</span> {restaurant.serviceLabel.toUpperCase()}</div>
          <h1 className="mt-3 mb-2.25 font-display text-[38px] leading-[1.12] font-normal tracking-[-.8px] max-[390px]:text-[33px] min-[761px]:mt-3.5 min-[761px]:text-[48px]">Good food, <em className="font-normal text-[#486c52]">good company.</em></h1>
          <p className="m-0 max-w-162.5 text-[13px] leading-[1.7] text-[#85867f] min-[761px]:text-[14px]">Welcome to {restaurant.name}. Browse the menu and add dishes to your table’s order.</p>
          {(restaurant.address || restaurant.openingHours) && <p className="mt-2 mb-0 text-xs leading-relaxed text-[#85867f]">{[restaurant.address, restaurant.openingHours].filter(Boolean).join(' · ')}</p>}
        </div>
        <div className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-full border border-[#e4e1d9] min-[761px]:h-15.75 min-[761px]:w-15.75"><span className="text-[6px] tracking-[.8px] text-[#8a8a82] min-[761px]:text-[7px]">YOUR TABLE</span><strong className="mt-0.5 font-display text-[18px] font-normal min-[761px]:text-[21px]">{restaurant.table.id}</strong></div>
      </div>

      {sessionClosed ? (
        <div className="mt-6.75 flex min-h-14.5 items-center gap-2.75 rounded-[7px] border border-[#dce7d8] bg-[#e9efe5] px-3.5 py-2.75"><span className="grid h-6.75 w-6.75 shrink-0 place-items-center rounded-full bg-[#d9e8d5] text-[#426b4a]"><Icon name="check" size={16}/></span><div><strong className="block font-serif text-[17px] font-normal text-[#3c5942]">Thanks for dining with us.</strong><small className="mt-0.75 block text-[11px] text-[#788274]">This Table {restaurant.table.id} session has been paid in test mode and is now closed.</small></div></div>
      ) : (
        <div className="mt-5 flex min-h-11.5 items-start gap-2.25 rounded-[7px] bg-[#f0eee7] px-4 py-2.5 text-[11px] leading-[1.4] text-[#6d7068] min-[761px]:mt-6.75 min-[761px]:items-center min-[761px]:py-0 min-[761px]:text-[12px]"><span className="text-[#b4784f]">✦</span><span>Everything is made fresh to order.</span><span className="ml-auto hidden text-[#93938b] min-[761px]:inline">Have an allergy? Just ask our team.</span></div>
      )}

      <div className="mt-8.5 flex scroll-mt-5 flex-col items-stretch justify-between gap-5 min-[761px]:flex-row min-[761px]:items-center" id="menu">
        <div className="flex flex-wrap gap-1.25">{categories.map((item) => <button key={item} className={`rounded-[20px] border border-transparent px-3 py-2.25 text-[11px] min-[761px]:px-3.75 min-[761px]:text-[12px] ${category === item ? 'bg-brand text-white' : 'bg-transparent text-[#82837c] hover:bg-[#eeede7] hover:text-[#4e5149]'}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <label className="flex h-10 w-full items-center gap-1.5 rounded-md border border-[#e4e2dc] bg-[#fbfaf7] px-2.25 text-[#898a82] min-[761px]:w-47.5"><span className="rotate-[-15deg] text-[20px] leading-none">⌕</span><input className="w-full border-0 bg-transparent text-[12px] text-ink outline-none placeholder:text-[#aaa9a2]" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a dish" aria-label="Find a dish"/></label>
      </div>

      <div className="mt-5.75 mb-3.75 flex items-end justify-between min-[761px]:mt-7">
        <div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">FROM OUR KITCHEN</span><h2 className="mt-1.25 mb-0 font-display text-[26px] font-normal tracking-[-.3px] min-[761px]:text-[29px]">{category === 'All' ? 'The menu' : category}</h2></div>
        <span className="pb-1 text-[12px] text-[#9a9b93]">{filteredMenu.filter(isItemAvailable).length} dishes</span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 min-[761px]:grid-cols-2 min-[761px]:gap-4.5 min-[1101px]:grid-cols-3">
        {filteredMenu.map((item) => (
          <article className="overflow-hidden rounded-[9px] border border-[#eeece6] bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_7px_20px_#373a3010]" key={item.id}>
            <div className={`relative grid h-41.25 place-items-center overflow-hidden max-[390px]:h-36.25 min-[761px]:h-35 min-[1101px]:h-37.5 before:absolute before:h-40 before:w-40 before:rounded-full before:border before:content-[''] after:absolute after:h-28.75 after:w-28.75 after:rounded-full after:border after:border-[#ffffff70] after:content-[''] ${isItemAvailable(item) ? 'before:border-[#ffffff66]' : 'before:border-[#ffffff30]'} ${dishBackgrounds[item.id % 5] || 'bg-[linear-gradient(135deg,#eee5d4,#e5ddc8)]'}`}>
              <span className="z-1 text-[58px] drop-shadow-[0_5px_6px_#37312625]">{item.emoji}</span>
              {item.tag && <span className="absolute top-2.5 left-2.5 z-1 rounded-[20px] border border-[#ffffff9c] bg-[#ffffffdb] px-2.25 py-1.5 text-[10px] text-[#696c62]">{item.tag}</span>}
              {!isItemAvailable(item) && <span className="absolute z-2 rounded bg-[#292b27b8] px-2.25 py-1.5 text-[12px] text-white">{getStockRemaining(item) === 0 ? 'Sold out' : 'Unavailable'}</span>}
            </div>
            <div className="p-3.75 min-[761px]:p-4">
              <div className="flex items-start justify-between gap-1.75"><h3 className="m-0 font-display text-[18px] leading-[1.28] font-normal">{item.name}</h3><strong className="mt-0.5 whitespace-nowrap text-[13px] font-semibold">{formatCurrency(item.price, restaurant)}</strong></div>
              <p className="mt-2.25 mb-3.5 text-[12px] leading-[1.6] text-[#8d8e87] min-[761px]:min-h-9.5">{item.description}</p>
              <div className="flex min-h-8.5 justify-end border-t border-[#f0efeb] pt-2.25">
                {sessionClosed ? <span className="text-[12px] text-[#a1a19a] min-[761px]:text-[11px]">Session closed</span> : isItemAvailable(item) ? (
                  cart[item.id] ? (
                    <div className="flex items-center gap-2.5 rounded-[5px] border border-[#dfe6dd] bg-[#f7faf5] px-2 py-1.25 text-[12px] font-semibold text-[#42654d] [&_button]:grid [&_button]:place-items-center [&_button]:border-0 [&_button]:bg-transparent [&_button]:p-0.75 [&_button]:text-[#42654d] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-40">
                      <button onClick={() => updateCart(item.id, -1)} aria-label={`Remove one ${item.name}`}><Icon name="minus" size={14}/></button>
                      <span className="min-w-2.25 text-center">{cart[item.id]}</span>
                      <button onClick={() => updateCart(item.id, 1)} disabled={cart[item.id] >= getStockRemaining(item)} aria-label={`Add one ${item.name}`}><Icon name="plus" size={14}/></button>
                    </div>
                  ) : <button className="flex items-center gap-1.25 rounded-[5px] border border-[#dfe6dd] bg-[#f7faf5] px-2.75 py-1.75 text-[12px] font-semibold text-[#42654d] hover:bg-[#edf3ea] min-[761px]:text-[11px]" onClick={() => updateCart(item.id, 1)}><Icon name="plus" size={15}/> Add</button>
                ) : <span className="text-[12px] text-[#a1a19a] min-[761px]:text-[11px]">Unavailable right now</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-1.75 text-[11px] text-[#92938c]"><span className="text-[15px] text-[#a47d54]">✳</span> Please let our team know about any dietary requirements.</div>

      {cartCount > 0 && !sessionClosed && (
        <div className="sticky bottom-18.75 z-2 my-5 mb-3.5 flex min-h-19.5 flex-wrap items-center gap-2.25 rounded-[9px] bg-[#2f4938] p-2.75 text-white shadow-[0_9px_28px_#2b3c2d33] min-[761px]:bottom-4.25 min-[761px]:gap-3.5 min-[761px]:px-4.25 min-[761px]:py-3.5">
          <div className="relative grid h-10.5 w-10.5 place-items-center rounded-[7px] bg-[#49644f]"><Icon name="bag" size={20}/><span className="absolute -top-1.25 -right-1.25 grid h-4 min-w-4 place-items-center rounded-full bg-[#e2ad75] text-[12px] font-bold text-[#312b22]">{cartCount}</span></div>
          <div><strong className="block text-[11px] font-semibold min-[761px]:text-[13px]">{cartCount} {cartCount === 1 ? 'item' : 'items'} in your order</strong><span className="mt-1 block text-[9px] text-[#c0c9bd] max-[390px]:hidden min-[761px]:text-[11px]">Added to your table’s bill</span></div>
          <div className="ml-auto pr-2 text-[12px] font-semibold min-[761px]:text-[16px]">{formatCurrency(cartTotal, restaurant)}</div>
          <button className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md border-0 bg-[#e8c39f] px-2.5 py-2.75 text-[10px] font-semibold text-[#322f28] hover:bg-[#f0d2b4] disabled:cursor-not-allowed disabled:opacity-55 max-[390px]:px-2 max-[390px]:py-2.5 max-[390px]:text-[9px] min-[761px]:px-4 min-[761px]:py-3.25 min-[761px]:text-[12px]" onClick={placeOrder} disabled={unavailableCartItems.length > 0}>{unavailableCartItems.length ? 'Check your cart' : <>Send to kitchen <Icon name="arrow" size={16}/></>}</button>
          {unavailableCartItems.length > 0 && <div className="ml-12.25 mr-0.75 mb-0.5 basis-full text-[11px] text-[#f5d9c1]">Some dishes no longer have enough stock. <button className="border-0 bg-transparent pl-0.75 text-[11px] text-[#f0c494] underline" onClick={removeUnavailableFromCart}>Update cart</button></div>}
        </div>
      )}

      <section className="mt-13 scroll-mt-5 border-t border-border pt-7.5" id="orders" aria-labelledby="customer-orders-title">
        {orders.length > 0 ? (
          <>
          <div className="mb-3.75 flex items-end justify-between"><div><span className="text-[10px] font-bold tracking-[1.35px] text-[#8b8c84]">AT YOUR TABLE</span><h2 className="mt-1.25 mb-0 font-display text-[26px] font-normal tracking-[-.3px]" id="customer-orders-title">Your orders</h2></div><span className="pb-1 text-[12px] text-[#9a9b93]">{orders.length} rounds</span></div>
          {orders.map((order) => <OrderCard key={order.id} order={order} restaurant={restaurant} customer/>)}
          <div className="mt-3.5 flex items-center gap-2 rounded-[7px] bg-[#eeeee8] p-4 text-[12px] text-[#75766f] min-[761px]:gap-3.75"><span>Current shared bill</span><strong className="text-[15px] text-[#343731]">{formatCurrency(billTotal, restaurant)}</strong><button className="ml-auto flex items-center gap-1.5 border-0 bg-transparent text-[12px] font-semibold text-[#44614b] disabled:cursor-not-allowed disabled:text-[#92938b]" onClick={onCheckout} disabled={sessionClosed || !allOrdersServed || billTotal <= 0}>{sessionClosed ? 'Paid' : allOrdersServed ? <>Pay bill <Icon name="arrow" size={15}/></> : 'Pay after serving'}</button></div>
          {!sessionClosed && !allOrdersServed && <p className="mt-2 mb-0 text-right text-[11px] text-[#999a92]">Your bill is ready to pay once every round has been served.</p>}
          </>
        ) : <><h2 className="mt-1.25 mb-0 font-display text-[26px] font-normal tracking-[-.3px]" id="customer-orders-title">Your orders</h2><p>You haven't placed any orders yet.</p></>}
      </section>
      <CustomerFooter restaurant={restaurant} />
      <CustomerNavigation className="fixed inset-x-0 bottom-0 z-4 justify-around gap-0 border-t border-[#e7e5df] bg-[#fbfaf7] px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:min-h-11 [&_a]:flex-1 [&_a]:items-center [&_a]:justify-center [&_a]:text-sm min-[761px]:hidden" />
    </section>
  );
}
