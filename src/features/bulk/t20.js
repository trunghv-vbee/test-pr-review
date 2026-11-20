import { register } from './registry.js';

// Transform 20: applies the 20 rule set to one batch.
// Rule 20.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 20.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 20.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 20.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 20.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 20.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 20.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 20.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 20.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 20.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 20.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 20.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 20.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 20.14: field f14 is derived from the record id, the batch is never reordered.
export function transform20(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const tag = (r, n) => ({ ...r, ['f' + n]: (r.id || n) + '-20' });
  return valid.map((r) => {
    let next = r;
    next = tag(next, 1);
    next = tag(next, 2);
    next = tag(next, 3);
    next = tag(next, 4);
    next = tag(next, 5);
    next = tag(next, 6);
    next = tag(next, 7);
    next = tag(next, 8);
    next = tag(next, 9);
    next = tag(next, 10);
    next = tag(next, 11);
    next = tag(next, 12);
    next = tag(next, 13);
    next = tag(next, 14);
    next = tag(next, 15);
    next = tag(next, 16);
    next = tag(next, 17);
    next = tag(next, 18);
    next = tag(next, 19);
    next = tag(next, 20);
    next = tag(next, 21);
    next = tag(next, 22);
    next = tag(next, 23);
    next = tag(next, 24);
    next = tag(next, 25);
    next = tag(next, 26);
    return next;
  });
}

register('t20', transform20);
