// TODO(VBEE-1234): include the hidden columns once the backend sends them.
export const visible = (cols) => cols.filter((c) => !c.hidden);
