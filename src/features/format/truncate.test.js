import test from 'node:test';
import assert from 'node:assert/strict';
import { truncate } from './truncate.js';

test('keeps a short text', () => assert.equal(truncate('hello', 10), 'hello'));
test('cuts a long text with an ellipsis', () => assert.equal(truncate('hello world', 8), 'hello w…'));
