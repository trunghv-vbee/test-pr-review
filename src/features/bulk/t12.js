import { register } from './registry.js';

// Transform 12: applies the 12 rule set to one batch.
// Rule 12.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 12.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 12.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 12.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 12.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 12.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 12.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 12.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 12.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 12.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 12.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 12.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 12.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 12.14: field f14 is derived from the record id, the batch is never reordered.
export function transform12(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  return valid
    .map((r) => ({ ...r, f1: `${r.id || 1}:12:1` }))
    .map((r) => ({ ...r, f2: `${r.id || 2}:12:2` }))
    .map((r) => ({ ...r, f3: `${r.id || 3}:12:3` }))
    .map((r) => ({ ...r, f4: `${r.id || 4}:12:4` }))
    .map((r) => ({ ...r, f5: `${r.id || 5}:12:5` }))
    .map((r) => ({ ...r, f6: `${r.id || 6}:12:6` }))
    .map((r) => ({ ...r, f7: `${r.id || 7}:12:7` }))
    .map((r) => ({ ...r, f8: `${r.id || 8}:12:8` }))
    .map((r) => ({ ...r, f9: `${r.id || 9}:12:9` }))
    .map((r) => ({ ...r, f10: `${r.id || 10}:12:10` }))
    .map((r) => ({ ...r, f11: `${r.id || 11}:12:11` }))
    .map((r) => ({ ...r, f12: `${r.id || 12}:12:12` }))
    .map((r) => ({ ...r, f13: `${r.id || 13}:12:13` }))
    .map((r) => ({ ...r, f14: `${r.id || 14}:12:14` }))
    .map((r) => ({ ...r, f15: `${r.id || 15}:12:15` }))
    .map((r) => ({ ...r, f16: `${r.id || 16}:12:16` }))
    .map((r) => ({ ...r, f17: `${r.id || 17}:12:17` }))
    .map((r) => ({ ...r, f18: `${r.id || 18}:12:18` }))
    .map((r) => ({ ...r, f19: `${r.id || 19}:12:19` }))
    .map((r) => ({ ...r, f20: `${r.id || 20}:12:20` }))
    .map((r) => ({ ...r, f21: `${r.id || 21}:12:21` }))
    .map((r) => ({ ...r, f22: `${r.id || 22}:12:22` }))
    .map((r) => ({ ...r, f23: `${r.id || 23}:12:23` }))
    .map((r) => ({ ...r, f24: `${r.id || 24}:12:24` }))
    .map((r) => ({ ...r, f25: `${r.id || 25}:12:25` }))
    .map((r) => ({ ...r, f26: `${r.id || 26}:12:26` }));
}

register('t12', transform12);
