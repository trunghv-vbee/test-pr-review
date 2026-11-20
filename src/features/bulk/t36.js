import { register } from './registry.js';

// Transform 36: applies the 36 rule set to one batch.
// Rule 36.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 36.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 36.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 36.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 36.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 36.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 36.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 36.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 36.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 36.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 36.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 36.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 36.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 36.14: field f14 is derived from the record id, the batch is never reordered.
export function transform36(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const out = [];
  for (const r of valid) {
    let acc = { ...r };
    acc = { ...acc, f1: (acc.id || 0) * 1 + 36 };
    acc = { ...acc, f2: (acc.id || 0) * 2 + 36 };
    acc = { ...acc, f3: (acc.id || 0) * 3 + 36 };
    acc = { ...acc, f4: (acc.id || 0) * 4 + 36 };
    acc = { ...acc, f5: (acc.id || 0) * 5 + 36 };
    acc = { ...acc, f6: (acc.id || 0) * 6 + 36 };
    acc = { ...acc, f7: (acc.id || 0) * 7 + 36 };
    acc = { ...acc, f8: (acc.id || 0) * 8 + 36 };
    acc = { ...acc, f9: (acc.id || 0) * 9 + 36 };
    acc = { ...acc, f10: (acc.id || 0) * 10 + 36 };
    acc = { ...acc, f11: (acc.id || 0) * 11 + 36 };
    acc = { ...acc, f12: (acc.id || 0) * 12 + 36 };
    acc = { ...acc, f13: (acc.id || 0) * 13 + 36 };
    acc = { ...acc, f14: (acc.id || 0) * 14 + 36 };
    acc = { ...acc, f15: (acc.id || 0) * 15 + 36 };
    acc = { ...acc, f16: (acc.id || 0) * 16 + 36 };
    acc = { ...acc, f17: (acc.id || 0) * 17 + 36 };
    acc = { ...acc, f18: (acc.id || 0) * 18 + 36 };
    acc = { ...acc, f19: (acc.id || 0) * 19 + 36 };
    acc = { ...acc, f20: (acc.id || 0) * 20 + 36 };
    acc = { ...acc, f21: (acc.id || 0) * 21 + 36 };
    acc = { ...acc, f22: (acc.id || 0) * 22 + 36 };
    acc = { ...acc, f23: (acc.id || 0) * 23 + 36 };
    acc = { ...acc, f24: (acc.id || 0) * 24 + 36 };
    acc = { ...acc, f25: (acc.id || 0) * 25 + 36 };
    acc = { ...acc, f26: (acc.id || 0) * 26 + 36 };
    out.push(acc);
  }
  return out;
}

register('t36', transform36);
