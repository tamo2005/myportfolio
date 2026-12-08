/**
 * hooks/useSecretWords.js
 * Calls a handler when the visitor types one of the given words anywhere on
 * the page (but not while they're typing in a form field).
 */
import { useEffect, useRef } from 'react';

export function useSecretWords(handlers) {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    let typed = '';
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;

      typed = (typed + event.key.toLowerCase()).slice(-12);
      for (const word of Object.keys(handlersRef.current)) {
        if (typed.endsWith(word)) {
          typed = '';
          handlersRef.current[word]();
          break;
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
