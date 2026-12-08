/**
 * components/intro/IntroSequence.jsx
 *
 * The opening titles, in the style of a studio logo:
 *
 *   1. Reel     Frames from the portfolio flip past, faster and faster, with
 *               motion blur, a slow camera pull-back and a rising red tint.
 *   2. Letters  The red title card cuts in. The reel keeps playing inside the
 *               letters of the name.
 *   3. Lit      The letters flash white, a flare sweeps across and the
 *               "Portfolio" line settles in underneath.
 *
 * Then the title card morphs into the hero heading (they share the layoutId
 * "hero-wordmark"). Plays once per browser tab. Click, Escape, Enter or Space
 * skips it. App.jsx skips it entirely for people who prefer reduced motion.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Wordmark from '../ui/Wordmark.jsx';
import { introLetterReel, introReel } from '../../content/profile.js';

/** Each frame stays up a little shorter than the last: 260 ms down to 55 ms. */
const frameTime = (index) => {
  const progress = index / (introReel.length - 1);
  return Math.round(260 - 205 * Math.pow(progress, 0.6));
};
const REEL_MS = introReel.reduce((sum, _, i) => sum + frameTime(i), 0);
const LETTERS_MS = 1300;
const LIT_MS = 1700;
const LETTER_FRAME_MS = 80;

const tones = {
  paper: { page: 'bg-paper text-ink', dot: 'rgb(0 0 0 / 0.22)' },
  red: { page: 'bg-red text-paper', dot: 'rgb(0 0 0 / 0.28)' },
  ink: { page: 'bg-ink text-paper', dot: 'rgb(236 29 36 / 0.55)' },
};

/** Start downloading every image the intro shows, so no frame flashes empty. */
function usePreload(urls) {
  useEffect(() => {
    urls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, [urls]);
}

function ReelFrame({ frame, index }) {
  const tone = tones[frame.tone];
  const tilt = ((index % 3) - 1) * 4;
  const duration = Math.max(0.08, frameTime(index) / 1000);

  return (
    <motion.div
      className={`absolute inset-0 flex items-center justify-center overflow-hidden ${tone.page}`}
      style={{ transformOrigin: 'left center' }}
      initial={{ rotateY: -80, x: '8%', opacity: 0.3, filter: 'blur(10px) brightness(1.6)' }}
      animate={{ rotateY: 0, x: '0%', opacity: 1, filter: 'blur(0px) brightness(1)' }}
      transition={{ duration, ease: 'easeOut' }}
    >
      {frame.image ? (
        <>
          <img src={frame.image} alt="" className="absolute inset-0 h-full w-full object-cover grayscale contrast-125" />
          <div className="intro-film absolute inset-0" />
        </>
      ) : (
        <>
          <div className="dots absolute inset-0" style={{ '--dot': tone.dot, '--dot-size': `${8 + (index % 4) * 3}px` }} />
          <span
            className="display relative whitespace-nowrap px-4 text-center"
            // Long words shrink so they always fit on one line on a phone.
            style={{ fontSize: `min(clamp(2.5rem, 17vw, 15rem), ${(165 / frame.word.length).toFixed(1)}vw)`, rotate: `${tilt}deg` }}
          >
            {frame.word}
          </span>
        </>
      )}
    </motion.div>
  );
}

export default function IntroSequence({ onDone }) {
  const [phase, setPhase] = useState('reel'); // 'reel' | 'letters' | 'lit'
  const [index, setIndex] = useState(0);
  const [letterFrame, setLetterFrame] = useState(0);
  const finished = useRef(false);

  const imageUrls = useMemo(
    () => [...new Set([...introReel.filter((f) => f.image).map((f) => f.image), ...introLetterReel])],
    [],
  );
  usePreload(imageUrls);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  }, [onDone]);

  // 1. The reel: advance one frame at a time, each a little faster.
  useEffect(() => {
    if (phase !== 'reel') return undefined;
    const timer = setTimeout(() => {
      if (index >= introReel.length - 1) setPhase('letters');
      else setIndex((i) => i + 1);
    }, frameTime(index));
    return () => clearTimeout(timer);
  }, [phase, index]);

  // 2 and 3. The title card: reel inside the letters, then lit, then done.
  useEffect(() => {
    if (phase === 'letters') {
      const reel = setInterval(() => setLetterFrame((f) => (f + 1) % introLetterReel.length), LETTER_FRAME_MS);
      const next = setTimeout(() => setPhase('lit'), LETTERS_MS);
      return () => {
        clearInterval(reel);
        clearTimeout(next);
      };
    }
    if (phase === 'lit') {
      const timer = setTimeout(finish, LIT_MS);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [phase, finish]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (['Escape', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finish]);

  // The screen floods red as the reel speeds up.
  const redFlood = (index / (introReel.length - 1)) * 0.7;
  const showCard = phase !== 'reel';

  return (
    <div className="fixed inset-0 z-150 cursor-strike overflow-hidden bg-ink" onClick={finish} aria-hidden="true">
      {/* 1. The reel, with a slow camera pull-back across the whole run */}
      {!showCard && (
        <motion.div
          className="absolute inset-0 perspective-[1400px]"
          initial={{ scale: 1.18, rotate: -1.5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: REEL_MS / 1000, ease: 'linear' }}
        >
          {/* Keep the previous frame underneath so each flip lands on a page, not black. */}
          {[index - 1, index].filter((i) => i >= 0).map((i) => (
            <ReelFrame key={i} frame={introReel[i]} index={i} />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-red mix-blend-multiply" style={{ opacity: redFlood }} />
        </motion.div>
      )}

      {/* 2 and 3. The title card */}
      {showCard && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="hero-glow" />
          <motion.div
            className="flex flex-col items-center"
            initial={{ scale: 1.35, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: (LETTERS_MS + LIT_MS) / 1000, ease: [0.1, 0.6, 0.2, 1] }, opacity: { duration: 0.12 } }}
          >
            <Wordmark
              as="div"
              size="intro"
              layoutId="hero-wordmark"
              shine={phase === 'lit'}
              textClassName={phase === 'letters' ? 'wordmark-reel' : 'wordmark-reel is-lit'}
              textStyle={{ backgroundImage: `linear-gradient(rgb(236 29 36 / 0.22), rgb(236 29 36 / 0.22)), url("${introLetterReel[letterFrame]}")` }}
            />
            <AnimatePresence>
              {phase === 'lit' && (
                <motion.p
                  className="narrow mt-[0.6em] font-bold uppercase text-paper"
                  style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1.6rem)' }}
                  initial={{ opacity: 0, letterSpacing: '1.4em' }}
                  animate={{ opacity: 0.9, letterSpacing: '0.6em' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: [0.2, 0.9, 0.1, 1] }}
                >
                  Portfolio
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* The flash and flare when the letters light up */}
          {phase === 'lit' && (
            <>
              <div className="intro-flash pointer-events-none absolute inset-0 bg-paper" />
              <div className="intro-flare pointer-events-none absolute left-0 right-0 top-1/2 h-0.75" />
            </>
          )}
        </div>
      )}

      <div className="intro-vignette pointer-events-none absolute inset-0" />
      <div className="grain" />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          finish();
        }}
        className="btn btn-ghost btn-sm absolute bottom-5 right-5 z-100 bg-ink/60"
      >
        Skip intro
      </button>
    </div>
  );
}
