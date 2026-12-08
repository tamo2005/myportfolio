/**
 * sections/PostCredits.jsx
 *
 * The post-credits scene after the footer. Plays once, line by line, when
 * it scrolls into view, ending on the classic "will return" card.
 */
import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Icon from '../components/ui/Icon.jsx';
import { postCredits } from '../content/jokes.js';
import { scrollToId } from '../lib/smoothScroll.js';

const beat = (delay) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, delay } },
});

export default function PostCredits({ onReplayIntro }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const state = inView ? 'show' : 'hidden';
  const endAt = 1.4 + postCredits.lines.length * 1.4;

  return (
    <section ref={ref} aria-label={postCredits.label} className="relative flex min-h-[90svh] flex-col items-center justify-center bg-ink px-6 py-24 text-center">
      <motion.p initial="hidden" animate={state} variants={beat(0)} className="narrow font-semibold text-paper/55">
        {postCredits.label}
      </motion.p>
      <motion.p initial="hidden" animate={state} variants={beat(0.5)} className="mt-6 max-w-xl text-xl italic text-paper/80">
        {postCredits.setting}
      </motion.p>

      <div className="mt-8 space-y-2">
        {postCredits.lines.map((line, i) => (
          <motion.p key={line} initial="hidden" animate={state} variants={beat(1.4 + i * 1.4)} className="text-lg font-semibold text-caption">
            {line}
          </motion.p>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, letterSpacing: '0.4em' }}
        animate={inView ? { opacity: 1, letterSpacing: '0.04em' } : {}}
        transition={{ duration: 1.6, delay: endAt, ease: [0.2, 0.9, 0.1, 1] }}
        className="display mt-16 text-[clamp(2.4rem,7.5vw,6rem)]"
      >
        {postCredits.endCard}
      </motion.h2>
      <motion.p initial="hidden" animate={state} variants={beat(endAt + 1.2)} className="mt-3 text-paper/65">
        {postCredits.kicker}
      </motion.p>

      <motion.div initial="hidden" animate={state} variants={beat(endAt + 1.8)} className="mt-10 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onReplayIntro} className="btn btn-ghost btn-sm">
          <Icon name="replay" size={16} />
          Replay the intro
        </button>
        <button type="button" onClick={() => scrollToId('top')} className="btn btn-red btn-sm">
          <Icon name="arrowUp" size={16} />
          Back to the top
        </button>
      </motion.div>
    </section>
  );
}
