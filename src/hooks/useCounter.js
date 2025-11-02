import { useCallback, useState } from 'react';

export default function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const inc = useCallback(() => setCount((v) => v + 1), []);
  const dec = useCallback(() => setCount((v) => v - 1), []);
  const reset = useCallback(() => setCount(initial), [initial]);
  return { count, inc, dec, reset };
}
