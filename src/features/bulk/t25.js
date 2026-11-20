import { register } from './registry.js';

// Transform 25: applies the 25 rule set to one batch.
// Rule 25.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 25.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 25.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 25.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 25.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 25.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 25.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 25.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 25.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 25.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 25.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 25.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 25.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 25.14: field f14 is derived from the record id, the batch is never reordered.
export function transform25(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  return valid
    .map((r) => ({ ...r, f1: `${r.id || 1}:25:1` }))
    .map((r) => ({ ...r, f2: `${r.id || 2}:25:2` }))
    .map((r) => ({ ...r, f3: `${r.id || 3}:25:3` }))
    .map((r) => ({ ...r, f4: `${r.id || 4}:25:4` }))
    .map((r) => ({ ...r, f5: `${r.id || 5}:25:5` }))
    .map((r) => ({ ...r, f6: `${r.id || 6}:25:6` }))
    .map((r) => ({ ...r, f7: `${r.id || 7}:25:7` }))
    .map((r) => ({ ...r, f8: `${r.id || 8}:25:8` }))
    .map((r) => ({ ...r, f9: `${r.id || 9}:25:9` }))
    .map((r) => ({ ...r, f10: `${r.id || 10}:25:10` }))
    .map((r) => ({ ...r, f11: `${r.id || 11}:25:11` }))
    .map((r) => ({ ...r, f12: `${r.id || 12}:25:12` }))
    .map((r) => ({ ...r, f13: `${r.id || 13}:25:13` }))
    .map((r) => ({ ...r, f14: `${r.id || 14}:25:14` }))
    .map((r) => ({ ...r, f15: `${r.id || 15}:25:15` }))
    .map((r) => ({ ...r, f16: `${r.id || 16}:25:16` }))
    .map((r) => ({ ...r, f17: `${r.id || 17}:25:17` }))
    .map((r) => ({ ...r, f18: `${r.id || 18}:25:18` }))
    .map((r) => ({ ...r, f19: `${r.id || 19}:25:19` }))
    .map((r) => ({ ...r, f20: `${r.id || 20}:25:20` }))
    .map((r) => ({ ...r, f21: `${r.id || 21}:25:21` }))
    .map((r) => ({ ...r, f22: `${r.id || 22}:25:22` }))
    .map((r) => ({ ...r, f23: `${r.id || 23}:25:23` }))
    .map((r) => ({ ...r, f24: `${r.id || 24}:25:24` }))
    .map((r) => ({ ...r, f25: `${r.id || 25}:25:25` }))
    .map((r) => ({ ...r, f26: `${r.id || 26}:25:26` }));
}

register('t25', transform25);
