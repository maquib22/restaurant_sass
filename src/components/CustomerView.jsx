import { useMemo, useState } from 'react';
import Icon from './Icon.jsx';
import OrderCard from './OrderCard.jsx';
import CustomerFooter from './CustomerFooter.jsx';
import CustomerNavigation from './CustomerNavigation.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

const categories = ['All', 'Small plates', 'Mains', 'Desserts', 'Drinks'];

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

      <div className="menu-toolbar" id="menu">
        <div className="category-tabs">{categories.map((item) => <button key={item} className={`category-tab ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a dish" aria-label="Find a dish"/></label>
      </div>

      <div className="section-heading">
        <div><span className="section-kicker">FROM OUR KITCHEN</span><h2>{category === 'All' ? 'The menu' : category}</h2></div>
        <span className="menu-count">{filteredMenu.filter(isItemAvailable).length} dishes</span>
      </div>

      <div className="menu-grid">
        {filteredMenu.map((item) => (
          <article className={`dish-card ${!isItemAvailable(item) ? 'unavailable' : ''}`} key={item.id}>
            <div className={`dish-art art-${item.id % 5}`}>
              <span className="dish-emoji">{item.emoji}</span>
              {item.tag && <span className="dish-tag">{item.tag}</span>}
              {!isItemAvailable(item) && <span className="sold-out">{getStockRemaining(item) === 0 ? 'Sold out' : 'Unavailable'}</span>}
            </div>
            <div className="dish-info">
              <div className="dish-title-row"><h3>{item.name}</h3><strong>{formatCurrency(item.price, restaurant)}</strong></div>
              <p>{item.description}</p>
              <div className="dish-footer">
                {sessionClosed ? <span className="unavailable-copy">Session closed</span> : isItemAvailable(item) ? (
                  cart[item.id] ? (
                    <div className="quantity-control">
                      <button onClick={() => updateCart(item.id, -1)} aria-label={`Remove one ${item.name}`}><Icon name="minus" size={14}/></button>
                      <span>{cart[item.id]}</span>
                      <button onClick={() => updateCart(item.id, 1)} disabled={cart[item.id] >= getStockRemaining(item)} aria-label={`Add one ${item.name}`}><Icon name="plus" size={14}/></button>
                    </div>
                  ) : <button className="add-button" onClick={() => updateCart(item.id, 1)}><Icon name="plus" size={15}/> Add</button>
                ) : <span className="unavailable-copy">Unavailable right now</span>}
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
      <CustomerNavigation className="fixed inset-x-0 bottom-0 z-[4] justify-around gap-0 border-t border-[#e7e5df] bg-[#fbfaf7] px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] [&_a]:flex [&_a]:min-h-11 [&_a]:flex-1 [&_a]:items-center [&_a]:justify-center [&_a]:text-sm min-[761px]:hidden" />
    </section>
  );
}
