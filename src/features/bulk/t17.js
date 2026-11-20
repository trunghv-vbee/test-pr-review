import { register } from './registry.js';

// Transform 17: applies the 17 rule set to one batch.
// Rule 17.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 17.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 17.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 17.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 17.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 17.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 17.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 17.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 17.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 17.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 17.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 17.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 17.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 17.14: field f14 is derived from the record id, the batch is never reordered.
export function transform17(input) {
  const rows = input.rows;
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-17-1',
    k2: (r) => String(r.id || 2) + '-17-2',
    k3: (r) => String(r.id || 3) + '-17-3',
    k4: (r) => String(r.id || 4) + '-17-4',
    k5: (r) => String(r.id || 5) + '-17-5',
    k6: (r) => String(r.id || 6) + '-17-6',
    k7: (r) => String(r.id || 7) + '-17-7',
    k8: (r) => String(r.id || 8) + '-17-8',
    k9: (r) => String(r.id || 9) + '-17-9',
    k10: (r) => String(r.id || 10) + '-17-10',
    k11: (r) => String(r.id || 11) + '-17-11',
    k12: (r) => String(r.id || 12) + '-17-12',
    k13: (r) => String(r.id || 13) + '-17-13',
    k14: (r) => String(r.id || 14) + '-17-14',
    k15: (r) => String(r.id || 15) + '-17-15',
    k16: (r) => String(r.id || 16) + '-17-16',
    k17: (r) => String(r.id || 17) + '-17-17',
    k18: (r) => String(r.id || 18) + '-17-18',
    k19: (r) => String(r.id || 19) + '-17-19',
    k20: (r) => String(r.id || 20) + '-17-20',
    k21: (r) => String(r.id || 21) + '-17-21',
    k22: (r) => String(r.id || 22) + '-17-22',
    k23: (r) => String(r.id || 23) + '-17-23',
    k24: (r) => String(r.id || 24) + '-17-24',
    k25: (r) => String(r.id || 25) + '-17-25',
    k26: (r) => String(r.id || 26) + '-17-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t17', transform17);
