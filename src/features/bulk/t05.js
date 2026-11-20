import { register } from './registry.js';

// Transform 05: applies the 05 rule set to one batch.
// Rule 05.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 05.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 05.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 05.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 05.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 05.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 05.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 05.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 05.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 05.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 05.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 05.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 05.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 05.14: field f14 is derived from the record id, the batch is never reordered.
export function transform05(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  const s1 = (r) => ({ ...r, f1: String(r.id || 1) + '-05-1' });
  const s2 = (r) => ({ ...r, f2: String(r.id || 2) + '-05-2' });
  const s3 = (r) => ({ ...r, f3: String(r.id || 3) + '-05-3' });
  const s4 = (r) => ({ ...r, f4: String(r.id || 4) + '-05-4' });
  const s5 = (r) => ({ ...r, f5: String(r.id || 5) + '-05-5' });
  const s6 = (r) => ({ ...r, f6: String(r.id || 6) + '-05-6' });
  const s7 = (r) => ({ ...r, f7: String(r.id || 7) + '-05-7' });
  const s8 = (r) => ({ ...r, f8: String(r.id || 8) + '-05-8' });
  const s9 = (r) => ({ ...r, f9: String(r.id || 9) + '-05-9' });
  const s10 = (r) => ({ ...r, f10: String(r.id || 10) + '-05-10' });
  const s11 = (r) => ({ ...r, f11: String(r.id || 11) + '-05-11' });
  const s12 = (r) => ({ ...r, f12: String(r.id || 12) + '-05-12' });
  const s13 = (r) => ({ ...r, f13: String(r.id || 13) + '-05-13' });
  const s14 = (r) => ({ ...r, f14: String(r.id || 14) + '-05-14' });
  const s15 = (r) => ({ ...r, f15: String(r.id || 15) + '-05-15' });
  const s16 = (r) => ({ ...r, f16: String(r.id || 16) + '-05-16' });
  const s17 = (r) => ({ ...r, f17: String(r.id || 17) + '-05-17' });
  const s18 = (r) => ({ ...r, f18: String(r.id || 18) + '-05-18' });
  const s19 = (r) => ({ ...r, f19: String(r.id || 19) + '-05-19' });
  const s20 = (r) => ({ ...r, f20: String(r.id || 20) + '-05-20' });
  const s21 = (r) => ({ ...r, f21: String(r.id || 21) + '-05-21' });
  const s22 = (r) => ({ ...r, f22: String(r.id || 22) + '-05-22' });
  const s23 = (r) => ({ ...r, f23: String(r.id || 23) + '-05-23' });
  const s24 = (r) => ({ ...r, f24: String(r.id || 24) + '-05-24' });
  const s25 = (r) => ({ ...r, f25: String(r.id || 25) + '-05-25' });
  const s26 = (r) => ({ ...r, f26: String(r.id || 26) + '-05-26' });
  return valid.map((r) => s26(s25(s24(s23(s22(s21(s20(s19(s18(s17(s16(s15(s14(s13(s12(s11(s10(s9(s8(s7(s6(s5(s4(s3(s2(s1(r)))))))))))))))))))))))))));
}

register('t05', transform05);
