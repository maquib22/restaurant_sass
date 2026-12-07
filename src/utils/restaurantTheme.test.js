import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { restaurantThemeStyles } from './restaurantTheme.js';

test('maps only configured restaurant theme tokens', () => {
  assert.deepEqual(restaurantThemeStyles({ brand: ' #123456 ', bodyFont: 'serif', unknown: 'ignored' }), {
    '--green': '#123456',
    '--font-restaurant-body': 'serif',
  });
});

test('leaves missing and invalid theme values to CSS defaults', () => {
  assert.deepEqual(restaurantThemeStyles(), {});
  assert.deepEqual(restaurantThemeStyles(null), {});
  assert.deepEqual(restaurantThemeStyles({ brand: '', accent: 42 }), {});
});
