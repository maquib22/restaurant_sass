import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { createOnboarding, resolveTable, tableUrl } from './onboarding.js';

test('validates a restaurant name and bounded whole table count', () => {
  assert.deepEqual(createOnboarding(' Café Juniper ', '2'), { name: 'Café Juniper', slug: 'cafe-juniper', tableCount: 2, address: '', openingHours: '', currency: 'INR', timeZone: 'Asia/Kolkata', tableLabels: ['1', '2'] });
  for (const count of ['', '0', '101', '1.5', '-1']) assert.equal(createOnboarding('Cafe', count), null);
  assert.equal(createOnboarding('   ', 2), null);
  assert.equal(createOnboarding('🍽️', 2), null);
});

test('supports unique table labels without changing table identity', () => {
  const original = createOnboarding('Cafe', 2);
  const renamed = createOnboarding('Cafe', 2, { tableLabels: ['Patio', 'Window'] });
  assert.deepEqual(renamed.tableLabels, ['Patio', 'Window']);
  assert.equal(tableUrl('https://example.com/', original, 1), tableUrl('https://example.com/', renamed, 1));
  assert.equal(createOnboarding('Cafe', 2, { tableLabels: ['Patio', ' patio '] }), null);
  assert.equal(createOnboarding('Cafe', 1, { tableLabels: ['x'.repeat(41)] }), null);
});

test('validates and normalizes optional restaurant profile fields', () => {
  const setup = createOnboarding('Cafe', 4, { currency: 'usd', timeZone: 'America/New_York', address: ' 1 Main St ', openingHours: 'Mon–Fri' });
  assert.equal(setup.currency, 'USD');
  assert.equal(setup.address, '1 Main St');
  assert.equal(setup.timeZone, 'America/New_York');
  assert.equal(createOnboarding('Cafe', 1, { currency: 'US' }), null);
  assert.equal(createOnboarding('Cafe', 1, { timeZone: 'Mars/Olympus' }), null);
});

test('table links identify the restaurant and reject invalid table contexts', () => {
  const setup = createOnboarding('My Restaurant', 3);
  const link = tableUrl('https://example.com/app?old=1#menu', setup, 2);
  assert.equal(link, 'https://example.com/app?restaurant=my-restaurant&table=2');
  assert.deepEqual(resolveTable(new URL(link).search, setup), { kind: 'table', table: '2' });
  assert.deepEqual(resolveTable('', setup), { kind: 'none' });
  for (const query of ['?restaurant=other&table=2', '?restaurant=my-restaurant&table=0', '?restaurant=my-restaurant&table=4', '?restaurant=my-restaurant&table=02', '?table=2']) {
    assert.deepEqual(resolveTable(query, setup), { kind: 'invalid' });
  }
  assert.deepEqual(resolveTable('?restaurant=my-restaurant&table=1', null), { kind: 'invalid' });
});
