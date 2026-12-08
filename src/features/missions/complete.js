import { completeMission, loadMissions } from './api.js';

export async function onComplete(id, setMissions) {
  await completeMission(id);
  setMissions(await loadMissions());
}
