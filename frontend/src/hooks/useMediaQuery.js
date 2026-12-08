/**
 * hooks/useMediaQuery.js
 * True while a CSS media query matches, e.g. useMediaQuery('(min-width: 1024px)').
 */
import { useSyncExternalStore } from 'react';

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True on devices with a precise pointer that can hover (a mouse or trackpad). */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');
