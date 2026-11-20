import { register } from './registry.js';

// Transform 11: applies the 11 rule set to one batch.
// Rule 11.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 11.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 11.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 11.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 11.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 11.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 11.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 11.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 11.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 11.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 11.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 11.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 11.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 11.14: field f14 is derived from the record id, the batch is never reordered.
export function transform11(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-11-1',
    k2: (r) => String(r.id || 2) + '-11-2',
    k3: (r) => String(r.id || 3) + '-11-3',
    k4: (r) => String(r.id || 4) + '-11-4',
    k5: (r) => String(r.id || 5) + '-11-5',
    k6: (r) => String(r.id || 6) + '-11-6',
    k7: (r) => String(r.id || 7) + '-11-7',
    k8: (r) => String(r.id || 8) + '-11-8',
    k9: (r) => String(r.id || 9) + '-11-9',
    k10: (r) => String(r.id || 10) + '-11-10',
    k11: (r) => String(r.id || 11) + '-11-11',
    k12: (r) => String(r.id || 12) + '-11-12',
    k13: (r) => String(r.id || 13) + '-11-13',
    k14: (r) => String(r.id || 14) + '-11-14',
    k15: (r) => String(r.id || 15) + '-11-15',
    k16: (r) => String(r.id || 16) + '-11-16',
    k17: (r) => String(r.id || 17) + '-11-17',
    k18: (r) => String(r.id || 18) + '-11-18',
    k19: (r) => String(r.id || 19) + '-11-19',
    k20: (r) => String(r.id || 20) + '-11-20',
    k21: (r) => String(r.id || 21) + '-11-21',
    k22: (r) => String(r.id || 22) + '-11-22',
    k23: (r) => String(r.id || 23) + '-11-23',
    k24: (r) => String(r.id || 24) + '-11-24',
    k25: (r) => String(r.id || 25) + '-11-25',
    k26: (r) => String(r.id || 26) + '-11-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t11', transform11);
