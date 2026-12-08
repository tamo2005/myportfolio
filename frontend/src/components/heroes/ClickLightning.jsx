/**
 * components/heroes/ClickLightning.jsx
 *
 * Every click with a mouse lands like a hammer strike: a small burst of
 * lightning at the cursor. The cursor itself is a plain CSS cursor image (see
 * styles/index.css), which the operating system draws, so it never lags.
 *
 * The bursts are added straight to the DOM instead of through React state,
 * so a click costs one element and one CSS animation, nothing more.
 * Skipped on touch screens and for people who prefer reduced motion.
 */
import { useEffect, useRef } from 'react';
import { useFinePointer } from '../../hooks/useMediaQuery.js';
import { prefersReducedMotion } from '../../lib/smoothScroll.js';

const BOLTS =
  'M4 -6 L10 -20 L4 -22 L12 -40 M-6 4 L-20 8 L-18 2 L-38 10 M6 6 L18 18 L12 20 L26 34 M-4 -8 L-14 -18 L-8 -20 L-22 -32';

// A fixed, trusted string (no user input), so innerHTML is safe here.
const BURST_SVG = `<svg viewBox="-50 -50 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${BOLTS}" stroke="#0b3a66" stroke-width="6"/><path d="${BOLTS}" stroke="#9fe8ff" stroke-width="3"/><path d="${BOLTS}" stroke="#fff" stroke-width="1"/></g><circle r="6" fill="#fff"/></svg>`;

const MAX_BURSTS = 6;

export default function ClickLightning() {
  const layer = useRef(null);
  const finePointer = useFinePointer();

  useEffect(() => {
    if (!finePointer || prefersReducedMotion()) return undefined;
    const onPointerDown = (event) => {
      if (event.button !== 0 || !layer.current) return;
      const burst = document.createElement('span');
      burst.className = 'zap';
      burst.style.left = `${event.clientX}px`;
      burst.style.top = `${event.clientY}px`;
      burst.style.setProperty('--turn', `${Math.round(Math.random() * 360)}deg`);
      burst.innerHTML = BURST_SVG;
      burst.addEventListener('animationend', () => burst.remove(), { once: true });
      layer.current.append(burst);
      while (layer.current.childElementCount > MAX_BURSTS) layer.current.firstElementChild.remove();
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [finePointer]);

  return <div ref={layer} className="pointer-events-none fixed inset-0 z-97" aria-hidden="true" />;
}
