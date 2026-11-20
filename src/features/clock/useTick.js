import { useEffect, useRef, useState } from 'react';

export function useTick(read) {
  const ref = useRef(read);
  ref.current = read;
  const [v, setV] = useState(null);
  useEffect(() => {
    const t = setInterval(() => setV(ref.current()), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- starts once on purpose; `ref` carries the latest `read`
  }, []);
  return v;
}
