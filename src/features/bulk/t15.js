import { register } from './registry.js';

// Transform 15: applies the 15 rule set to one batch.
// Rule 15.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 15.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 15.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 15.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 15.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 15.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 15.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 15.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 15.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 15.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 15.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 15.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 15.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 15.14: field f14 is derived from the record id, the batch is never reordered.
export function transform15(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-15-1',
    k2: (r) => String(r.id || 2) + '-15-2',
    k3: (r) => String(r.id || 3) + '-15-3',
    k4: (r) => String(r.id || 4) + '-15-4',
    k5: (r) => String(r.id || 5) + '-15-5',
    k6: (r) => String(r.id || 6) + '-15-6',
    k7: (r) => String(r.id || 7) + '-15-7',
    k8: (r) => String(r.id || 8) + '-15-8',
    k9: (r) => String(r.id || 9) + '-15-9',
    k10: (r) => String(r.id || 10) + '-15-10',
    k11: (r) => String(r.id || 11) + '-15-11',
    k12: (r) => String(r.id || 12) + '-15-12',
    k13: (r) => String(r.id || 13) + '-15-13',
    k14: (r) => String(r.id || 14) + '-15-14',
    k15: (r) => String(r.id || 15) + '-15-15',
    k16: (r) => String(r.id || 16) + '-15-16',
    k17: (r) => String(r.id || 17) + '-15-17',
    k18: (r) => String(r.id || 18) + '-15-18',
    k19: (r) => String(r.id || 19) + '-15-19',
    k20: (r) => String(r.id || 20) + '-15-20',
    k21: (r) => String(r.id || 21) + '-15-21',
    k22: (r) => String(r.id || 22) + '-15-22',
    k23: (r) => String(r.id || 23) + '-15-23',
    k24: (r) => String(r.id || 24) + '-15-24',
    k25: (r) => String(r.id || 25) + '-15-25',
    k26: (r) => String(r.id || 26) + '-15-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t15', transform15);
