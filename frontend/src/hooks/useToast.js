/**
 * hooks/useToast.js
 *
 * Returns a function that shows a toast speech bubble:
 *   const toast = useToast();
 *   toast({ text: 'I am Groot.', by: 'Groot', note: 'optional second line',
 *           action: { label: 'Book a call', onClick } });
 */
import { useContext } from 'react';
import { ToastContext } from '../context/toast.js';

export function useToast() {
  return useContext(ToastContext);
}
