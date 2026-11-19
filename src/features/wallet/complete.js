import { completeMission, loadMissions } from '../missions/api.js';

export async function onComplete(id, setMissions) {
  await completeMission(id);
  setMissions(await loadMissions());
}
