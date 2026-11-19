export async function getDraft(id) {
  return (await fetch(`/api/drafts/${id}`)).json();
}

export async function saveDraft(id, text) {
  await fetch(`/api/drafts/${id}`, { method: 'PUT', body: JSON.stringify({ text }) });
}
