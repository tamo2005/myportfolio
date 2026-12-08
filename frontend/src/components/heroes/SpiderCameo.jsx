/**
 * components/heroes/SpiderCameo.jsx
 *
 * The wall-crawler drops in on a web over the projects, sways a little, and
 * says something when you poke him. Hidden on small screens, where he'd sit
 * on top of the section title.
 */
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { SpiderArt } from './HeroArt.jsx';
import { comicSfx } from '../../lib/cameos.js';
import { spideyLines } from '../../content/jokes.js';

export default function SpiderCameo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [line, setLine] = useState(-1);

  // He says hello a moment after he lands.
  useEffect(() => {
    if (!inView) return undefined;
    const timer = setTimeout(() => setLine((l) => (l < 0 ? 0 : l)), 1300);
    return () => clearTimeout(timer);
  }, [inView]);

  const poke = (event) => {
    setLine((l) => (l + 1) % spideyLines.length);
    comicSfx('Thwip!', { x: event.clientX - 70, y: event.clientY - 40, color: 'var(--color-red)', size: 'md', rotate: -10 });
  };

  return (
    <div ref={ref} className="pointer-events-none absolute right-[5%] top-0 z-10 hidden md:block">
      <motion.div
        initial={{ y: '-115%' }}
        animate={inView ? { y: '0%' } : undefined}
        transition={{ type: 'spring', stiffness: 110, damping: 10, delay: 0.25 }}
      >
        <div className="spidey-sway">
          <div className="mx-auto h-20 w-0.5 bg-ink/60" />
          <button
            type="button"
            onClick={poke}
            className="pointer-events-auto block w-[78px] transition-transform hover:scale-105"
            aria-label="Poke the wall-crawler"
          >
            <SpiderArt pose="hang" webColor="rgb(0 0 0 / 0.6)" className="block w-full" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {line >= 0 && (
            <motion.p
              key={line}
              role="status"
              className="bubble absolute right-full top-[58%] mr-3 w-56 text-[0.95rem]"
              initial={{ scale: 0.4, opacity: 0, x: 20 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            >
              {spideyLines[line]}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
