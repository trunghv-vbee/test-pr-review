import { loadMe } from '../missions/api.js';

export function onWalletPush(setMe) {
  return loadMe().then(setMe);
}
