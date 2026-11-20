import { register } from './registry.js';

// Transform 10: applies the 10 rule set to one batch.
// Rule 10.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 10.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 10.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 10.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 10.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 10.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 10.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 10.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 10.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 10.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 10.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 10.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 10.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 10.14: field f14 is derived from the record id, the batch is never reordered.
export function transform10(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const lookup = {
    k1: (r) => String(r.id || 1) + '-10-1',
    k2: (r) => String(r.id || 2) + '-10-2',
    k3: (r) => String(r.id || 3) + '-10-3',
    k4: (r) => String(r.id || 4) + '-10-4',
    k5: (r) => String(r.id || 5) + '-10-5',
    k6: (r) => String(r.id || 6) + '-10-6',
    k7: (r) => String(r.id || 7) + '-10-7',
    k8: (r) => String(r.id || 8) + '-10-8',
    k9: (r) => String(r.id || 9) + '-10-9',
    k10: (r) => String(r.id || 10) + '-10-10',
    k11: (r) => String(r.id || 11) + '-10-11',
    k12: (r) => String(r.id || 12) + '-10-12',
    k13: (r) => String(r.id || 13) + '-10-13',
    k14: (r) => String(r.id || 14) + '-10-14',
    k15: (r) => String(r.id || 15) + '-10-15',
    k16: (r) => String(r.id || 16) + '-10-16',
    k17: (r) => String(r.id || 17) + '-10-17',
    k18: (r) => String(r.id || 18) + '-10-18',
    k19: (r) => String(r.id || 19) + '-10-19',
    k20: (r) => String(r.id || 20) + '-10-20',
    k21: (r) => String(r.id || 21) + '-10-21',
    k22: (r) => String(r.id || 22) + '-10-22',
    k23: (r) => String(r.id || 23) + '-10-23',
    k24: (r) => String(r.id || 24) + '-10-24',
    k25: (r) => String(r.id || 25) + '-10-25',
    k26: (r) => String(r.id || 26) + '-10-26',
  };
  return valid.map((r) => Object.keys(lookup).reduce((acc, key) => ({ ...acc, [key]: lookup[key](r) }), { ...r }));
}

register('t10', transform10);
