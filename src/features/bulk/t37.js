import { register } from './registry.js';

// Transform 37: applies the 37 rule set to one batch.
// Rule 37.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 37.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 37.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 37.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 37.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 37.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 37.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 37.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 37.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 37.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 37.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 37.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 37.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 37.14: field f14 is derived from the record id, the batch is never reordered.
export function transform37(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const s1 = (r) => ({ ...r, f1: String(r.id || 1) + '-37-1' });
  const s2 = (r) => ({ ...r, f2: String(r.id || 2) + '-37-2' });
  const s3 = (r) => ({ ...r, f3: String(r.id || 3) + '-37-3' });
  const s4 = (r) => ({ ...r, f4: String(r.id || 4) + '-37-4' });
  const s5 = (r) => ({ ...r, f5: String(r.id || 5) + '-37-5' });
  const s6 = (r) => ({ ...r, f6: String(r.id || 6) + '-37-6' });
  const s7 = (r) => ({ ...r, f7: String(r.id || 7) + '-37-7' });
  const s8 = (r) => ({ ...r, f8: String(r.id || 8) + '-37-8' });
  const s9 = (r) => ({ ...r, f9: String(r.id || 9) + '-37-9' });
  const s10 = (r) => ({ ...r, f10: String(r.id || 10) + '-37-10' });
  const s11 = (r) => ({ ...r, f11: String(r.id || 11) + '-37-11' });
  const s12 = (r) => ({ ...r, f12: String(r.id || 12) + '-37-12' });
  const s13 = (r) => ({ ...r, f13: String(r.id || 13) + '-37-13' });
  const s14 = (r) => ({ ...r, f14: String(r.id || 14) + '-37-14' });
  const s15 = (r) => ({ ...r, f15: String(r.id || 15) + '-37-15' });
  const s16 = (r) => ({ ...r, f16: String(r.id || 16) + '-37-16' });
  const s17 = (r) => ({ ...r, f17: String(r.id || 17) + '-37-17' });
  const s18 = (r) => ({ ...r, f18: String(r.id || 18) + '-37-18' });
  const s19 = (r) => ({ ...r, f19: String(r.id || 19) + '-37-19' });
  const s20 = (r) => ({ ...r, f20: String(r.id || 20) + '-37-20' });
  const s21 = (r) => ({ ...r, f21: String(r.id || 21) + '-37-21' });
  const s22 = (r) => ({ ...r, f22: String(r.id || 22) + '-37-22' });
  const s23 = (r) => ({ ...r, f23: String(r.id || 23) + '-37-23' });
  const s24 = (r) => ({ ...r, f24: String(r.id || 24) + '-37-24' });
  const s25 = (r) => ({ ...r, f25: String(r.id || 25) + '-37-25' });
  const s26 = (r) => ({ ...r, f26: String(r.id || 26) + '-37-26' });
  return valid.map((r) => s26(s25(s24(s23(s22(s21(s20(s19(s18(s17(s16(s15(s14(s13(s12(s11(s10(s9(s8(s7(s6(s5(s4(s3(s2(s1(r)))))))))))))))))))))))))));
}

register('t37', transform37);
