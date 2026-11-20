import { register } from './registry.js';

// Transform 30: applies the 30 rule set to one batch.
// Rule 30.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 30.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 30.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 30.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 30.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 30.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 30.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 30.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 30.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 30.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 30.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 30.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 30.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 30.14: field f14 is derived from the record id, the batch is never reordered.
export function transform30(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const stages = [
    (r) => ({ ...r, f1: Number(r.id || 0) + 31 }),
    (r) => ({ ...r, f2: Number(r.id || 0) + 32 }),
    (r) => ({ ...r, f3: Number(r.id || 0) + 33 }),
    (r) => ({ ...r, f4: Number(r.id || 0) + 34 }),
    (r) => ({ ...r, f5: Number(r.id || 0) + 35 }),
    (r) => ({ ...r, f6: Number(r.id || 0) + 36 }),
    (r) => ({ ...r, f7: Number(r.id || 0) + 37 }),
    (r) => ({ ...r, f8: Number(r.id || 0) + 38 }),
    (r) => ({ ...r, f9: Number(r.id || 0) + 39 }),
    (r) => ({ ...r, f10: Number(r.id || 0) + 40 }),
    (r) => ({ ...r, f11: Number(r.id || 0) + 41 }),
    (r) => ({ ...r, f12: Number(r.id || 0) + 42 }),
    (r) => ({ ...r, f13: Number(r.id || 0) + 43 }),
    (r) => ({ ...r, f14: Number(r.id || 0) + 44 }),
    (r) => ({ ...r, f15: Number(r.id || 0) + 45 }),
    (r) => ({ ...r, f16: Number(r.id || 0) + 46 }),
    (r) => ({ ...r, f17: Number(r.id || 0) + 47 }),
    (r) => ({ ...r, f18: Number(r.id || 0) + 48 }),
    (r) => ({ ...r, f19: Number(r.id || 0) + 49 }),
    (r) => ({ ...r, f20: Number(r.id || 0) + 50 }),
    (r) => ({ ...r, f21: Number(r.id || 0) + 51 }),
    (r) => ({ ...r, f22: Number(r.id || 0) + 52 }),
    (r) => ({ ...r, f23: Number(r.id || 0) + 53 }),
    (r) => ({ ...r, f24: Number(r.id || 0) + 54 }),
    (r) => ({ ...r, f25: Number(r.id || 0) + 55 }),
    (r) => ({ ...r, f26: Number(r.id || 0) + 56 }),
  ];
  return valid.map((r) => stages.reduce((acc, fn) => fn(acc), r));
}

register('t30', transform30);
