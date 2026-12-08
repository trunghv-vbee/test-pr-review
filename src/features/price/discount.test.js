import test from 'node:test';
import assert from 'node:assert/strict';
import { discounted } from './discount.js';

test('member discount', () => assert.ok(discounted(100, true) < 100));
test('no discount for a guest', () => assert.equal(discounted(100, false), 100));
