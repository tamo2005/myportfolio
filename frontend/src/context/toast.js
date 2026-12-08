/**
 * context/toast.js
 * The context behind toast messages. Use the useToast() hook to show one;
 * <ToastProvider> renders them.
 */
import { createContext } from 'react';

export const ToastContext = createContext(() => {});
