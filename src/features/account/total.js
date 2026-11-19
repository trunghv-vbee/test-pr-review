import { loadMe } from '../missions/api.js';

export async function planTotal() {
  const me = await loadMe();
  return me.plan_points + me.captured_referral_credits;
}
