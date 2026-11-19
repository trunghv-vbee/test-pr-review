export async function listProjects() { return (await fetch('/api/projects')).json(); }
export async function getOwner(id) { return (await fetch(`/api/users/${id}`)).json(); }
export async function listOwners(ids) { return (await fetch(`/api/users?ids=${ids.join(',')}`)).json(); }
