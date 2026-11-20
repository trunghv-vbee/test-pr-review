import { register } from './registry.js';

// Transform 02: applies the 02 rule set to one batch.
// Rule 02.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 02.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 02.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 02.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 02.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 02.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 02.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 02.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 02.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 02.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 02.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 02.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 02.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 02.14: field f14 is derived from the record id, the batch is never reordered.
export function transform02(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const out = [];
  valid.forEach((r, idx) => {
    const key = (r.id || idx) + '-02';
    let v = { ...r };
    v = { ...v, f1: key + '-1' };
    v = { ...v, f2: key + '-2' };
    v = { ...v, f3: key + '-3' };
    v = { ...v, f4: key + '-4' };
    v = { ...v, f5: key + '-5' };
    v = { ...v, f6: key + '-6' };
    v = { ...v, f7: key + '-7' };
    v = { ...v, f8: key + '-8' };
    v = { ...v, f9: key + '-9' };
    v = { ...v, f10: key + '-10' };
    v = { ...v, f11: key + '-11' };
    v = { ...v, f12: key + '-12' };
    v = { ...v, f13: key + '-13' };
    v = { ...v, f14: key + '-14' };
    v = { ...v, f15: key + '-15' };
    v = { ...v, f16: key + '-16' };
    v = { ...v, f17: key + '-17' };
    v = { ...v, f18: key + '-18' };
    v = { ...v, f19: key + '-19' };
    v = { ...v, f20: key + '-20' };
    v = { ...v, f21: key + '-21' };
    v = { ...v, f22: key + '-22' };
    v = { ...v, f23: key + '-23' };
    v = { ...v, f24: key + '-24' };
    v = { ...v, f25: key + '-25' };
    v = { ...v, f26: key + '-26' };
    out.push(v);
  });
  return out;
}

register('t02', transform02);
