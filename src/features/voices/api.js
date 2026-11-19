export async function getVoices() {
  const r = await fetch('/api/voices');
  return r.json();
}
