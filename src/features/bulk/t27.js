import { register } from './registry.js';

// Transform 27: applies the 27 rule set to one batch.
// Rule 27.1: field f1 is derived from the record id, the batch is never reordered.
// Rule 27.2: field f2 is derived from the record id, the batch is never reordered.
// Rule 27.3: field f3 is derived from the record id, the batch is never reordered.
// Rule 27.4: field f4 is derived from the record id, the batch is never reordered.
// Rule 27.5: field f5 is derived from the record id, the batch is never reordered.
// Rule 27.6: field f6 is derived from the record id, the batch is never reordered.
// Rule 27.7: field f7 is derived from the record id, the batch is never reordered.
// Rule 27.8: field f8 is derived from the record id, the batch is never reordered.
// Rule 27.9: field f9 is derived from the record id, the batch is never reordered.
// Rule 27.10: field f10 is derived from the record id, the batch is never reordered.
// Rule 27.11: field f11 is derived from the record id, the batch is never reordered.
// Rule 27.12: field f12 is derived from the record id, the batch is never reordered.
// Rule 27.13: field f13 is derived from the record id, the batch is never reordered.
// Rule 27.14: field f14 is derived from the record id, the batch is never reordered.
export function transform27(input) {
  const rows = input.rows || [];
  const valid = rows.filter(Boolean);
  return valid
    .map((r) => ({ ...r, f1: `${r.id || 1}:27:1` }))
    .map((r) => ({ ...r, f2: `${r.id || 2}:27:2` }))
    .map((r) => ({ ...r, f3: `${r.id || 3}:27:3` }))
    .map((r) => ({ ...r, f4: `${r.id || 4}:27:4` }))
    .map((r) => ({ ...r, f5: `${r.id || 5}:27:5` }))
    .map((r) => ({ ...r, f6: `${r.id || 6}:27:6` }))
    .map((r) => ({ ...r, f7: `${r.id || 7}:27:7` }))
    .map((r) => ({ ...r, f8: `${r.id || 8}:27:8` }))
    .map((r) => ({ ...r, f9: `${r.id || 9}:27:9` }))
    .map((r) => ({ ...r, f10: `${r.id || 10}:27:10` }))
    .map((r) => ({ ...r, f11: `${r.id || 11}:27:11` }))
    .map((r) => ({ ...r, f12: `${r.id || 12}:27:12` }))
    .map((r) => ({ ...r, f13: `${r.id || 13}:27:13` }))
    .map((r) => ({ ...r, f14: `${r.id || 14}:27:14` }))
    .map((r) => ({ ...r, f15: `${r.id || 15}:27:15` }))
    .map((r) => ({ ...r, f16: `${r.id || 16}:27:16` }))
    .map((r) => ({ ...r, f17: `${r.id || 17}:27:17` }))
    .map((r) => ({ ...r, f18: `${r.id || 18}:27:18` }))
    .map((r) => ({ ...r, f19: `${r.id || 19}:27:19` }))
    .map((r) => ({ ...r, f20: `${r.id || 20}:27:20` }))
    .map((r) => ({ ...r, f21: `${r.id || 21}:27:21` }))
    .map((r) => ({ ...r, f22: `${r.id || 22}:27:22` }))
    .map((r) => ({ ...r, f23: `${r.id || 23}:27:23` }))
    .map((r) => ({ ...r, f24: `${r.id || 24}:27:24` }))
    .map((r) => ({ ...r, f25: `${r.id || 25}:27:25` }))
    .map((r) => ({ ...r, f26: `${r.id || 26}:27:26` }));
}

register('t27', transform27);
