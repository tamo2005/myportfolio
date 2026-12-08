/**
 * sections/Hero.jsx
 *
 * The title card. A round portrait badge pops in above the name. The red-box
 * wordmark is the page's <h1>: after the intro it arrives by morphing from the
 * intro logo ('morph'); on a repeat visit it stamps in ('stamp'). Halftone dots
 * follow the cursor, and the whole card drifts up and fades as you scroll away.
 */
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Wordmark from '../components/ui/Wordmark.jsx';
import Icon from '../components/ui/Icon.jsx';
import { hero, origin } from '../content/profile.js';
import { site } from '../config/site.js';
import { scrollToId } from '../lib/smoothScroll.js';

const rise = (delay) => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.2, 0.9, 0.1, 1] } },
});

export default function Hero({ ready, entrance }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Halftone spotlight follows the pointer (CSS reads --mx/--my).
  const onPointerMove = (event) => {
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${event.clientX - box.left}px`);
    ref.current.style.setProperty('--my', `${event.clientY - box.top}px`);
  };

  // Text follows the wordmark: later after a morph, sooner after a stamp.
  const base = entrance === 'morph' ? 0.75 : 0.35;
  const state = ready ? 'show' : 'hidden';

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-svh items-center overflow-hidden bg-ink"
    >
      <div className="hero-dots" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <motion.div style={{ y, opacity }} className="container-x relative z-10 flex flex-col items-center pb-24 pt-24 text-center">
        {/* Portrait badge. Always rendered so the layout doesn't jump; it pops in once the page is ready. */}
        <motion.div
          className="hero-portrait relative z-20 -mb-1 sm:-mb-3 lg:-mb-4"
          initial={{ scale: 0, rotate: -18, opacity: 0 }}
          animate={ready ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0, rotate: -18, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: ready ? Math.max(0, base - 0.2) : 0 }}
        >
          <img src={origin.photo.cutout} alt={origin.photo.alt} width="720" height="1026" fetchPriority="high" />
        </motion.div>

        {ready ? (
          <Wordmark
            as="h1"
            size="hero"
            shine
            layoutId="hero-wordmark"
            initial={entrance === 'stamp' ? { scale: 1.35, opacity: 0, rotate: -2 } : false}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{
              layout: { duration: 0.95, ease: [0.7, 0, 0.2, 1] },
              default: { type: 'spring', stiffness: 260, damping: 18 },
            }}
          />
        ) : (
          // Holds the space while the intro plays.
          <div className="wordmark wordmark--hero invisible" aria-hidden="true">Tamagno Roy</div>
        )}

        <motion.p
          className="narrow mt-8 text-[clamp(1.5rem,3.4vw,2.6rem)] font-extrabold leading-tight"
          initial="hidden"
          animate={state}
          variants={rise(base)}
        >
          {hero.tagline}
        </motion.p>

        <motion.div initial="hidden" animate={state} variants={rise(base + 0.12)} className="mt-4 max-w-[36rem]">
          <p className="lead text-paper/85">{hero.summary}</p>
          <p className="mt-2 text-paper/65">{hero.detail}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={state}
          variants={rise(base + 0.24)}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#projects"
            onClick={(event) => {
              event.preventDefault();
              scrollToId('projects');
            }}
            className="btn btn-red"
          >
            See my projects
          </a>
          <a href={site.resumeUrl} download={site.resumeFileName} className="btn btn-ghost">
            <Icon name="download" size={18} />
            Download résumé
          </a>
          <a href={site.calendarUrl} target="_blank" rel="noreferrer" className="text-link px-3 py-2">
            Book a call
          </a>
        </motion.div>

        <motion.p
          initial="hidden"
          animate={state}
          variants={rise(base + 0.36)}
          className="mx-auto mt-10 max-w-[30rem] text-balance text-[0.95rem] text-paper/75"
        >
          <span className="rec-dot mr-2.5 inline-block align-middle" aria-hidden="true" />
          {hero.status}
        </motion.p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: base + 0.8 }}
        className="absolute inset-x-0 bottom-6 text-center text-sm text-paper/55"
      >
        {hero.scrollHint}
      </motion.p>
    </section>
  );
}
