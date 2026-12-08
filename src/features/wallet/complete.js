import { completeMission, loadMissions, loadMe } from '../missions/api.js';

export async function onComplete(id, setMissions, setMe) {
  await completeMission(id);
  setMissions(await loadMissions());
  setMe(await loadMe());
}
