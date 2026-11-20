import { register } from './registry.js';

// Transform 38: applies the 38 rule set to one batch.
// Rule 38.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 38.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 38.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 38.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 38.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 38.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 38.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 38.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 38.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 38.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 38.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 38.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 38.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 38.14: field f14 is derived from the record id, the batch is never reordered.
export function transform38(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-38-1',
    k2: (r) => String(r.id || 2) + '-38-2',
    k3: (r) => String(r.id || 3) + '-38-3',
    k4: (r) => String(r.id || 4) + '-38-4',
    k5: (r) => String(r.id || 5) + '-38-5',
    k6: (r) => String(r.id || 6) + '-38-6',
    k7: (r) => String(r.id || 7) + '-38-7',
    k8: (r) => String(r.id || 8) + '-38-8',
    k9: (r) => String(r.id || 9) + '-38-9',
    k10: (r) => String(r.id || 10) + '-38-10',
    k11: (r) => String(r.id || 11) + '-38-11',
    k12: (r) => String(r.id || 12) + '-38-12',
    k13: (r) => String(r.id || 13) + '-38-13',
    k14: (r) => String(r.id || 14) + '-38-14',
    k15: (r) => String(r.id || 15) + '-38-15',
    k16: (r) => String(r.id || 16) + '-38-16',
    k17: (r) => String(r.id || 17) + '-38-17',
    k18: (r) => String(r.id || 18) + '-38-18',
    k19: (r) => String(r.id || 19) + '-38-19',
    k20: (r) => String(r.id || 20) + '-38-20',
    k21: (r) => String(r.id || 21) + '-38-21',
    k22: (r) => String(r.id || 22) + '-38-22',
    k23: (r) => String(r.id || 23) + '-38-23',
    k24: (r) => String(r.id || 24) + '-38-24',
    k25: (r) => String(r.id || 25) + '-38-25',
    k26: (r) => String(r.id || 26) + '-38-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t38', transform38);
