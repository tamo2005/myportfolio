/**
 * components/layout/BackToTop.jsx
 * The star shield. It appears after you've scrolled a while; click it and it
 * gets thrown up the page and comes back while you scroll to the top. The
 * first time, Steve Rogers has something to say.
 */
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ShieldArt } from '../heroes/HeroArt.jsx';
import { useToast } from '../../hooks/useToast.js';
import { scrollToId } from '../../lib/smoothScroll.js';
import { backToTopLine } from '../../content/jokes.js';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [throws, setThrows] = useState(0);
  const joked = useRef(false);
  const toast = useToast();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > window.innerHeight * 1.5));

  const goUp = () => {
    setThrows((n) => n + 1);
    scrollToId('top');
    if (!joked.current) {
      joked.current = true;
      toast(backToTopLine);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={goUp}
          aria-label="Back to the top"
          className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full transition-transform hover:-rotate-12 hover:scale-110"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ type: 'spring', stiffness: 380, damping: 20 }}
        >
          {/* A new key restarts the throw animation on every click. */}
          <span key={throws} className={`block h-full w-full ${throws ? 'shield-throw' : ''}`}>
            <ShieldArt className="block h-full w-full drop-shadow-[3px_4px_0_rgb(0_0_0/0.45)]" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
