import test from 'node:test';
import assert from 'node:assert/strict';
import reducer, { restaurantActions as actions } from './restaurantSlice.js';

test('placing an order updates inventory and clears the cart atomically', () => {
  let state = reducer(undefined, actions.updateCart({ id: 1, amount: 2 }));
  state = reducer(state, actions.placeOrder());
  assert.equal(state.orders.at(-1).items[0].quantity, 2);
  assert.equal(state.orders.at(-1).round, 2);
  assert.equal(state.menu[0].stockRemaining, 6);
  assert.deepEqual(state.cart, {});
});

test('unavailable items block orders and can be removed from the cart', () => {
  let state = reducer(undefined, actions.updateCart({ id: 1, amount: 9 }));
  state = reducer(state, actions.placeOrder());
  assert.equal(state.orders.length, 1);
  state = reducer(state, actions.removeUnavailableFromCart());
  assert.equal(state.cart[1], 8);
  state = reducer(state, actions.toggleAvailability(1));
  state = reducer(state, actions.removeUnavailableFromCart());
  assert.deepEqual(state.cart, {});
});

test('payment requires served orders and prevents subsequent orders', () => {
  let state = reducer(undefined, actions.completePayment());
  assert.equal(state.sessionClosed, false);
  state = reducer(state, actions.moveOrder({ id: 'R-104', status: 'Served' }));
  state = reducer(state, actions.completePayment());
  assert.equal(state.sessionClosed, true);
  state = reducer(state, actions.updateCart({ id: 1, amount: 1 }));
  state = reducer(state, actions.placeOrder());
  assert.equal(state.orders.length, 1);
});
