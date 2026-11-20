export async function waitForExport(id, getStatus, onTick) {
  for (;;) {
    const s = await getStatus(id);
    onTick(s);
    if (s === 'DONE') return s;
    await new Promise((r) => setTimeout(r, 1000));
  }
}
