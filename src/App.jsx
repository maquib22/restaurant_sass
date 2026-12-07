import { useState } from 'react';
import restaurantConfig from './config/restaurant.js';
import { useDispatch, useSelector } from 'react-redux';
import { restaurantActions } from './store/restaurantSlice.js';
import AdminView from './components/AdminView.jsx';
import AddDishModal from './components/AddDishModal.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import CustomerView from './components/CustomerView.jsx';
import Icon from './components/Icon.jsx';
import KitchenView from './components/KitchenView.jsx';
import Sidebar from './components/Sidebar.jsx';
import StaffView from './components/StaffView.jsx';
import Topbar from './components/Topbar.jsx';
import { getStockRemaining, isItemAvailable } from './utils/inventory.js';

function App() {
  const [role, setRole] = useState('customer');
  const dispatch = useDispatch();
  const { menu, cart, orders, sessionClosed } = useSelector((state) => state.restaurant);
  const [notice, setNotice] = useState('');
  const [activeModal, setActiveModal] = useState(null);

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = menu.reduce((sum, item) => sum + (cart[item.id] || 0) * item.price, 0);
  const billTotal = orders.reduce((sum, order) => sum + order.items.reduce((subtotal, item) => subtotal + item.quantity * item.price, 0), 0);
  const activeOrders = orders.filter((order) => order.status !== 'Served');
  const unavailableCartItems = menu.filter((item) => cart[item.id] && (!isItemAvailable(item) || cart[item.id] > getStockRemaining(item)));
  const allOrdersServed = orders.length > 0 && orders.every((order) => order.status === 'Served');

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const updateCart = (id, amount) => dispatch(restaurantActions.updateCart({ id, amount }));
  const placeOrder = () => {
    if (sessionClosed) return;
    if (unavailableCartItems.length) {
      showNotice('Remove unavailable dishes before sending this round');
      return;
    }
    if (!Object.keys(cart).length) return;
    const nextRound = orders.reduce((max, order) => Math.max(max, order.round), 0) + 1;
    dispatch(restaurantActions.placeOrder());
    showNotice(`Round ${nextRound} sent to the kitchen`);
  };
  const removeUnavailableFromCart = () => dispatch(restaurantActions.removeUnavailableFromCart());
  const moveOrder = (id, status) => dispatch(restaurantActions.moveOrder({ id, status }));
  const toggleAvailability = (id) => dispatch(restaurantActions.toggleAvailability(id));
  const updateStock = (id, stock) => dispatch(restaurantActions.updateStock({ id, stock }));
  const addMenuItem = (item) => dispatch(restaurantActions.addMenuItem(item));

  const completeTestPayment = () => {
    if (!allOrdersServed || billTotal <= 0) return;
    dispatch(restaurantActions.completePayment());
    setActiveModal(null);
    showNotice('Test payment successful · Table session closed');
  };

  return (
    <div className="app-shell">
      <Sidebar role={role} onRoleChange={setRole} activeOrderCount={activeOrders.length} billTotal={billTotal} restaurant={restaurantConfig}/>

      <main className="main-area">
        <Topbar role={role} restaurant={restaurantConfig}/>
        {role === 'customer' && (
          <CustomerView
            menu={menu}
            cart={cart}
            orders={orders}
            cartCount={cartCount}
            cartTotal={cartTotal}
            billTotal={billTotal}
            updateCart={updateCart}
            placeOrder={placeOrder}
            unavailableCartItems={unavailableCartItems}
            removeUnavailableFromCart={removeUnavailableFromCart}
            sessionClosed={sessionClosed}
            onCheckout={() => setActiveModal('checkout')}
            allOrdersServed={allOrdersServed}
            restaurant={restaurantConfig}
          />
        )}
        {role === 'kitchen' && <KitchenView orders={orders} activeOrders={activeOrders} onAdvance={moveOrder} restaurant={restaurantConfig}/>}
        {role === 'staff' && <StaffView orders={orders} billTotal={billTotal} onServe={(id) => moveOrder(id, 'Served')} onCloseBill={() => showNotice('Close the bill after the customer completes test checkout.')} restaurant={restaurantConfig}/>}
        {role === 'admin' && <AdminView menu={menu} onToggleAvailability={toggleAvailability} onStockChange={updateStock} onAddDish={() => setActiveModal('add-dish')} restaurant={restaurantConfig}/>}
      </main>

      {notice && <div className="toast"><span className="toast-check"><Icon name="check" size={14}/></span>{notice}</div>}
      {activeModal === 'add-dish' && <AddDishModal onClose={() => setActiveModal(null)} onSave={addMenuItem} restaurant={restaurantConfig}/>}
      {activeModal === 'checkout' && allOrdersServed && <CheckoutModal orders={orders} billTotal={billTotal} onClose={() => setActiveModal(null)} onPay={completeTestPayment} restaurant={restaurantConfig}/>}
    </div>
  );
}

export default App;
