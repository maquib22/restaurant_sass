import { useReduxState } from './store/useReduxState.js';
import demoRestaurantConfig from './config/restaurant.js';
import { useDispatch, useSelector } from 'react-redux';
import { restaurantActions } from './store/restaurantSlice.js';
import AdminView from './components/AdminView.jsx';
import AddDishModal from './components/modals/AddDishModal.jsx';
import CheckoutModal from './components/modals/CheckoutModal.jsx';
import CustomerView from './components/CustomerView.jsx';
import Icon from './components/Icon.jsx';
import KitchenView from './components/KitchenView.jsx';
import Sidebar from './components/Sidebar.jsx';
import StaffView from './components/StaffView.jsx';
import Topbar from './components/Topbar.jsx';
import { getStockRemaining, isItemAvailable } from './utils/inventory.js';
import { restaurantThemeStyles } from './utils/restaurantTheme.js';
import Onboarding from './features/onboarding/Onboarding.jsx';
import { readSetup, resolveTable, STORAGE_KEY } from './features/onboarding/onboarding.js';

function App() {
  const [role, setRole] = useReduxState('app.role', 'customer');
  const [setup, setSetup] = useReduxState('app.setup', readSetup);
  const [setupOpen, setSetupOpen] = useReduxState('app.setupOpen', false);
  const [storageError, setStorageError] = useReduxState('app.storageError', '');
  const dispatch = useDispatch();
  const { menu, cart, orders, sessionClosed } = useSelector((state) => state.restaurant);
  const [notice, setNotice] = useReduxState('app.notice', '');
  const [activeModal, setActiveModal] = useReduxState('app.activeModal', null);
  const tableContext = resolveTable(window.location.search, setup);
  const restaurantConfig = {
    ...demoRestaurantConfig,
    ...(setup ? { name: setup.name, slug: setup.slug, currency: setup.currency, timeZone: setup.timeZone, address: setup.address, openingHours: setup.openingHours } : {}),
    table: { ...demoRestaurantConfig.table, id: setup ? setup.tableLabels[tableContext.kind === 'table' ? Number(tableContext.table) - 1 : 0] : demoRestaurantConfig.table.id },
  };

  const saveSetup = (next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSetup(next);
      setStorageError('');
      if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
    } catch {
      setStorageError('Could not save setup in this browser. Check your browser storage settings.');
    }
  };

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
    <div className="min-h-screen bg-surface font-body text-ink" style={restaurantThemeStyles(restaurantConfig.theme)}>
      <Sidebar role={role} onRoleChange={setRole} activeOrderCount={activeOrders.length} billTotal={billTotal} restaurant={restaurantConfig}/>

      <main className="min-h-screen pb-15.5 min-[761px]:ml-57.5 min-[761px]:pb-0 min-[1101px]:ml-65 print:ml-0 print:pb-0">
        <Topbar role={role} restaurant={restaurantConfig}/>
        {tableContext.kind === 'invalid' && !setupOpen && <div role="alert" className="mx-auto max-w-3xl p-8 text-sm">This demo QR link cannot be resolved in this browser. The restaurant setup may be missing or the table may be invalid. <button className="text-brand underline" onClick={() => setSetupOpen(true)}>Open restaurant setup</button></div>}
        {setupOpen && <Onboarding initialSetup={setup} onSave={saveSetup} onClose={() => setSetupOpen(false)} storageError={storageError}/>}
        {!setupOpen && tableContext.kind !== 'invalid' && role === 'customer' && (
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
        {!setupOpen && tableContext.kind !== 'invalid' && role === 'kitchen' && <KitchenView orders={orders} activeOrders={activeOrders} onAdvance={moveOrder} restaurant={restaurantConfig}/>}
        {!setupOpen && tableContext.kind !== 'invalid' && role === 'staff' && <StaffView orders={orders} billTotal={billTotal} onServe={(id) => moveOrder(id, 'Served')} onCloseBill={() => showNotice('Close the bill after the customer completes test checkout.')} restaurant={restaurantConfig}/>}
        {!setupOpen && tableContext.kind !== 'invalid' && role === 'admin' && <AdminView menu={menu} onToggleAvailability={toggleAvailability} onStockChange={updateStock} onAddDish={() => setActiveModal('add-dish')} onSetupRestaurant={() => setSetupOpen(true)} restaurant={restaurantConfig}/>}
      </main>

      {notice && <div role="status" className="fixed right-6 bottom-6 z-10 flex items-center gap-2.25 rounded-[7px] bg-[#293f30] px-3.75 py-3 text-[11px] text-white shadow-[0_8px_30px_#1c2c2040]"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#456a4e] text-[#d2e1ce]"><Icon name="check" size={14}/></span>{notice}</div>}
      {activeModal === 'add-dish' && <AddDishModal onClose={() => setActiveModal(null)} onSave={addMenuItem} restaurant={restaurantConfig}/>}
      {activeModal === 'checkout' && allOrdersServed && <CheckoutModal orders={orders} billTotal={billTotal} onClose={() => setActiveModal(null)} onPay={completeTestPayment} restaurant={restaurantConfig}/>}
    </div>
  );
}

export default App;
