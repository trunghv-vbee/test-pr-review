import { register } from './registry.js';

// Transform 01: applies the 01 rule set to one batch.
// Rule 01.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 01.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 01.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 01.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 01.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 01.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 01.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 01.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 01.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 01.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 01.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 01.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 01.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 01.14: field f14 is derived from the record id, the batch is never reordered.
export function transform01(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-01-1',
    k2: (r) => String(r.id || 2) + '-01-2',
    k3: (r) => String(r.id || 3) + '-01-3',
    k4: (r) => String(r.id || 4) + '-01-4',
    k5: (r) => String(r.id || 5) + '-01-5',
    k6: (r) => String(r.id || 6) + '-01-6',
    k7: (r) => String(r.id || 7) + '-01-7',
    k8: (r) => String(r.id || 8) + '-01-8',
    k9: (r) => String(r.id || 9) + '-01-9',
    k10: (r) => String(r.id || 10) + '-01-10',
    k11: (r) => String(r.id || 11) + '-01-11',
    k12: (r) => String(r.id || 12) + '-01-12',
    k13: (r) => String(r.id || 13) + '-01-13',
    k14: (r) => String(r.id || 14) + '-01-14',
    k15: (r) => String(r.id || 15) + '-01-15',
    k16: (r) => String(r.id || 16) + '-01-16',
    k17: (r) => String(r.id || 17) + '-01-17',
    k18: (r) => String(r.id || 18) + '-01-18',
    k19: (r) => String(r.id || 19) + '-01-19',
    k20: (r) => String(r.id || 20) + '-01-20',
    k21: (r) => String(r.id || 21) + '-01-21',
    k22: (r) => String(r.id || 22) + '-01-22',
    k23: (r) => String(r.id || 23) + '-01-23',
    k24: (r) => String(r.id || 24) + '-01-24',
    k25: (r) => String(r.id || 25) + '-01-25',
    k26: (r) => String(r.id || 26) + '-01-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t01', transform01);
