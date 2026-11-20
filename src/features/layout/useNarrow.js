import { useEffect, useState } from 'react';

export function useNarrow() {
  const [narrow, setNarrow] = useState(window.innerWidth < 640);
  useEffect(() => {
    window.addEventListener('resize', () => setNarrow(window.innerWidth < 640));
  }, []);
  return narrow;
}
