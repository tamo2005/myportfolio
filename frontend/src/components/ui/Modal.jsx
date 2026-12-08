/**
 * components/ui/Modal.jsx
 * An accessible dialog drawn as a comic panel. Closes on Escape, on the close
 * button or a click outside. Keeps keyboard focus inside while open and
 * returns it to where it was when closed.
 */
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import Icon from './Icon.jsx';
import { lockScroll } from '../../lib/smoothScroll.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

function Dialog({ onClose, label, children, wide }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previous = document.activeElement;
    const unlock = lockScroll();
    panelRef.current?.querySelector('[data-autofocus]')?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeRef.current();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlock();
      previous?.focus?.();
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[110] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        data-lenis-prevent
        className={`panel relative max-h-[90vh] w-full overflow-y-auto shadow-[10px_10px_0_var(--color-red)] ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}
        initial={{ scale: 0.85, rotate: -2, y: 30, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, rotate: 1.5, y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      >
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          className="btn btn-paper btn-sm absolute right-3 top-3 z-10 !min-h-10 !px-2.5"
          aria-label="Close"
        >
          <Icon name="close" size={20} />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Modal({ open, onClose, label, children, wide = false }) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <Dialog onClose={onClose} label={label} wide={wide}>
          {children}
        </Dialog>
      )}
    </AnimatePresence>,
    document.body,
  );
}
