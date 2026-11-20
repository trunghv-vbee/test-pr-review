import { register } from './registry.js';

// Transform 24: applies the 24 rule set to one batch.
// Rule 24.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 24.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 24.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 24.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 24.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 24.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 24.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 24.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 24.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 24.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 24.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 24.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 24.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 24.14: field f14 is derived from the record id, the batch is never reordered.
export function transform24(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  return valid
    .map((r) => ({ ...r, f1: `${r.id || 1}:24:1` }))
    .map((r) => ({ ...r, f2: `${r.id || 2}:24:2` }))
    .map((r) => ({ ...r, f3: `${r.id || 3}:24:3` }))
    .map((r) => ({ ...r, f4: `${r.id || 4}:24:4` }))
    .map((r) => ({ ...r, f5: `${r.id || 5}:24:5` }))
    .map((r) => ({ ...r, f6: `${r.id || 6}:24:6` }))
    .map((r) => ({ ...r, f7: `${r.id || 7}:24:7` }))
    .map((r) => ({ ...r, f8: `${r.id || 8}:24:8` }))
    .map((r) => ({ ...r, f9: `${r.id || 9}:24:9` }))
    .map((r) => ({ ...r, f10: `${r.id || 10}:24:10` }))
    .map((r) => ({ ...r, f11: `${r.id || 11}:24:11` }))
    .map((r) => ({ ...r, f12: `${r.id || 12}:24:12` }))
    .map((r) => ({ ...r, f13: `${r.id || 13}:24:13` }))
    .map((r) => ({ ...r, f14: `${r.id || 14}:24:14` }))
    .map((r) => ({ ...r, f15: `${r.id || 15}:24:15` }))
    .map((r) => ({ ...r, f16: `${r.id || 16}:24:16` }))
    .map((r) => ({ ...r, f17: `${r.id || 17}:24:17` }))
    .map((r) => ({ ...r, f18: `${r.id || 18}:24:18` }))
    .map((r) => ({ ...r, f19: `${r.id || 19}:24:19` }))
    .map((r) => ({ ...r, f20: `${r.id || 20}:24:20` }))
    .map((r) => ({ ...r, f21: `${r.id || 21}:24:21` }))
    .map((r) => ({ ...r, f22: `${r.id || 22}:24:22` }))
    .map((r) => ({ ...r, f23: `${r.id || 23}:24:23` }))
    .map((r) => ({ ...r, f24: `${r.id || 24}:24:24` }))
    .map((r) => ({ ...r, f25: `${r.id || 25}:24:25` }))
    .map((r) => ({ ...r, f26: `${r.id || 26}:24:26` }));
}

register('t24', transform24);
