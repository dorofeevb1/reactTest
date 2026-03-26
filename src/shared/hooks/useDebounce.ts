import { useEffect, useRef } from 'react';

export function useDebounce<T>(value: T, delay: number, callback: (value: T) => void): void {
  const callbackRef = useRef(callback);
  const isFirstRender = useRef(true);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      callbackRef.current(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);
}
