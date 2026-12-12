const test = require('node:test');
const assert = require('node:assert');
const { getTotal } = require('./app');

test('cart total is calculated correctly', () => {
  assert.strictEqual(getTotal(100, 3), 300);
});