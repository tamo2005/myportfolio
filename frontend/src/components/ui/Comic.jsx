/**
 * components/ui/Comic.jsx
 * Comic lettering pieces: speech bubbles, caption boxes, sound effects and
 * status stamps. Styles live in styles/comic.css.
 */
import { motion } from 'motion/react';

/** Pops in with a spring when its parent panel is revealed. */
const popIn = {
  hidden: { scale: 0.4, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 380, damping: 18, delay: 0.35 } },
};

// Where the tail sits: under the bubble on the left or right, or on top pointing up.
const tails = {
  left: { left: '18%' },
  right: { right: '18%', transform: 'scaleX(-1)' },
  up: { left: '55%', top: 'auto', bottom: 'calc(100% - 3px)', transform: 'scaleY(-1)' },
};

/**
 * A speech bubble. `tail` is 'left' or 'right' (under the bubble) or 'up'
 * (on top, for a bubble placed below the speaker).
 */
export function Bubble({ children, tail = 'left', className = '', animate = true }) {
  const side = tails[tail] ?? tails.left;
  return (
    <motion.p className={`bubble ${className}`} variants={animate ? popIn : undefined}>
      {children}
      <svg className="bubble-tail" style={side} viewBox="0 0 30 24" aria-hidden="true">
        <path d="M3 -1 Q 9 14 27 23 Q 16 12 17 -1" fill="#fff" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </motion.p>
  );
}

/** The yellow narrator box. */
export function Caption({ children, className = '' }) {
  return <p className={`caption ${className}`}>{children}</p>;
}

/** Comic sound-effect lettering, e.g. <Sfx>Bzzt!</Sfx>. Decorative only. */
export function Sfx({ children, className = '', rotate = -8 }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`sfx ${className}`}
      variants={{
        hidden: { scale: 2.2, opacity: 0, rotate: rotate - 12 },
        show: { scale: 1, opacity: 1, rotate, transition: { type: 'spring', stiffness: 420, damping: 14, delay: 0.5 } },
      }}
    >
      {children}
    </motion.span>
  );
}

const stampColors = {
  Live: 'text-red',
  Complete: 'text-ink',
  'In progress': 'text-red-deep',
};

/** A rubber stamp showing a project's status. */
export function Stamp({ status, onDark = false }) {
  const color = onDark ? 'text-caption' : stampColors[status] ?? 'text-ink';
  return <span className={`stamp ${color}`}>{status}</span>;
}
