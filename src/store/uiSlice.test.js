import test from 'node:test';
import assert from 'node:assert/strict';
import reducer, { uiActions } from './uiSlice.js';

test('scoped UI values update independently and are cleared on unmount', () => {
  let state = reducer(undefined, uiActions.setValue({ key: 'qr.1.image', value: 'one' }));
  state = reducer(state, uiActions.setValue({ key: 'qr.2.image', value: 'two' }));
  state = reducer(state, uiActions.clearValue('qr.1.image'));
  assert.deepEqual(state, { 'qr.2.image': 'two' });
});
