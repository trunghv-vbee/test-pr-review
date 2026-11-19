import test from 'node:test';
import assert from 'node:assert/strict';
import { discounted } from './discount.js';

test('member discount', () => assert.equal(discounted(100, true), 90));
test('no discount for a guest', () => assert.equal(discounted(100, false), 100));
