import { createSlice } from '@reduxjs/toolkit';
import demoMenu from '../data/menu.js';
import { getStockRemaining, isItemAvailable } from '../utils/inventory.js';

const initialState = {
  menu: demoMenu,
  cart: {},
  orders: [
    { id: 'R-104', round: 1, time: '12:18 PM', status: 'Preparing', items: [{ name: 'Wild mushroom risotto', quantity: 1, price: 580 }, { name: 'Blood orange spritz', quantity: 2, price: 320 }] },
  ],
  sessionClosed: false,
};

const restaurantSlice = createSlice({
  name: 'restaurant',
  initialState,
  reducers: {
    updateCart(state, { payload: { id, amount } }) {
      const quantity = Math.max(0, (state.cart[id] || 0) + amount);
      if (quantity) state.cart[id] = quantity;
      else delete state.cart[id];
    },
    placeOrder(state) {
      if (state.sessionClosed || state.menu.some((item) => state.cart[item.id] && (!isItemAvailable(item) || state.cart[item.id] > getStockRemaining(item)))) return;
      const items = state.menu.filter((item) => state.cart[item.id] && item.available).map((item) => ({ name: item.name, quantity: state.cart[item.id], price: item.price }));
      if (!items.length) return;
      const round = state.orders.reduce((max, order) => Math.max(max, order.round), 0) + 1;
      state.orders.push({ id: `R-${104 + state.orders.length}`, round, time: 'Just now', status: 'New', items });
      state.menu.forEach((item) => {
        if (state.cart[item.id]) item.stockRemaining = Math.max(0, getStockRemaining(item) - state.cart[item.id]);
      });
      state.cart = {};
    },
    removeUnavailableFromCart(state) {
      state.menu.forEach((item) => {
        if (!state.cart[item.id]) return;
        if (!isItemAvailable(item)) delete state.cart[item.id];
        else if (state.cart[item.id] > getStockRemaining(item)) state.cart[item.id] = getStockRemaining(item);
      });
    },
    moveOrder(state, { payload: { id, status } }) {
      const order = state.orders.find((entry) => entry.id === id);
      if (order) order.status = status;
    },
    toggleAvailability(state, { payload: id }) {
      const item = state.menu.find((entry) => entry.id === id);
      if (item) item.available = !item.available;
    },
    updateStock(state, { payload: { id, stock } }) {
      const item = state.menu.find((entry) => entry.id === id);
      if (item) item.stockRemaining = stock === '' ? '' : Math.max(0, Math.floor(Number(stock) || 0));
    },
    addMenuItem(state, { payload }) { state.menu.push(payload); },
    completePayment(state) {
      const total = state.orders.reduce((sum, order) => sum + order.items.reduce((subtotal, item) => subtotal + item.quantity * item.price, 0), 0);
      if (state.orders.length && state.orders.every((order) => order.status === 'Served') && total > 0) state.sessionClosed = true;
    },
  },
});

export const restaurantActions = restaurantSlice.actions;
export default restaurantSlice.reducer;
