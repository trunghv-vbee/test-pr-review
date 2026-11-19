export async function completeMission(id) { return fetch(`/api/missions/${id}/complete`, { method: 'POST' }); }
export async function loadMissions() { return (await fetch('/api/missions')).json(); }
export async function loadMe() { return (await fetch('/api/me')).json(); }
