import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      console.log('Debounce aplicado:', value);
      setDebouncedValue(value);
    }, delay);
    return () => {
      console.log('Debounce cancelado - nova tecla pressionada');
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
