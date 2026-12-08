/**
 * components/ui/ToastProvider.jsx
 * Shows short speech-bubble messages in the bottom-left corner. Wrap the app
 * in it and call useToast() anywhere below.
 */
import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ToastContext } from '../../context/toast.js';

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (toast) => {
      nextId.current += 1;
      const id = nextId.current;
      setToasts((list) => [...list.slice(-2), { ...toast, id }]);
      window.setTimeout(() => dismiss(id), toast.duration ?? 5000);
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-20 left-4 z-[120] flex max-w-[min(26rem,calc(100vw-6rem))] flex-col items-start gap-4"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.6, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, x: -40, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="bubble pointer-events-auto origin-bottom-left text-base shadow-[5px_5px_0_var(--color-red)]"
            >
              <span className="block">{t.text}</span>
              {t.note && <span className="mt-1 block text-sm font-medium">{t.note}</span>}
              {t.by && <span className="narrow mt-1.5 block text-sm font-semibold text-red-deep">— {t.by}</span>}
              {t.action && (
                <button
                  type="button"
                  className="btn btn-ink btn-sm mt-3"
                  onClick={() => {
                    t.action.onClick();
                    dismiss(t.id);
                  }}
                >
                  {t.action.label}
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
