import { register } from './registry.js';

// Transform 21: applies the 21 rule set to one batch.
// Rule 21.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 21.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 21.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 21.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 21.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 21.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 21.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 21.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 21.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 21.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 21.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 21.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 21.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 21.14: field f14 is derived from the record id, the batch is never reordered.
export function transform21(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const stages = [
    (r) => ({ ...r, f1: Number(r.id || 0) + 22 }),
    (r) => ({ ...r, f2: Number(r.id || 0) + 23 }),
    (r) => ({ ...r, f3: Number(r.id || 0) + 24 }),
    (r) => ({ ...r, f4: Number(r.id || 0) + 25 }),
    (r) => ({ ...r, f5: Number(r.id || 0) + 26 }),
    (r) => ({ ...r, f6: Number(r.id || 0) + 27 }),
    (r) => ({ ...r, f7: Number(r.id || 0) + 28 }),
    (r) => ({ ...r, f8: Number(r.id || 0) + 29 }),
    (r) => ({ ...r, f9: Number(r.id || 0) + 30 }),
    (r) => ({ ...r, f10: Number(r.id || 0) + 31 }),
    (r) => ({ ...r, f11: Number(r.id || 0) + 32 }),
    (r) => ({ ...r, f12: Number(r.id || 0) + 33 }),
    (r) => ({ ...r, f13: Number(r.id || 0) + 34 }),
    (r) => ({ ...r, f14: Number(r.id || 0) + 35 }),
    (r) => ({ ...r, f15: Number(r.id || 0) + 36 }),
    (r) => ({ ...r, f16: Number(r.id || 0) + 37 }),
    (r) => ({ ...r, f17: Number(r.id || 0) + 38 }),
    (r) => ({ ...r, f18: Number(r.id || 0) + 39 }),
    (r) => ({ ...r, f19: Number(r.id || 0) + 40 }),
    (r) => ({ ...r, f20: Number(r.id || 0) + 41 }),
    (r) => ({ ...r, f21: Number(r.id || 0) + 42 }),
    (r) => ({ ...r, f22: Number(r.id || 0) + 43 }),
    (r) => ({ ...r, f23: Number(r.id || 0) + 44 }),
    (r) => ({ ...r, f24: Number(r.id || 0) + 45 }),
    (r) => ({ ...r, f25: Number(r.id || 0) + 46 }),
    (r) => ({ ...r, f26: Number(r.id || 0) + 47 }),
  ];
  return valid.map((r) => stages.reduce((acc, fn) => fn(acc), r));
}

register('t21', transform21);
