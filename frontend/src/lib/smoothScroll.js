/**
 * lib/smoothScroll.js
 *
 * One shared Lenis instance for smooth scrolling, plus helpers to jump to a
 * section and to freeze scrolling while an overlay (intro, menu, modal) is open.
 * People who prefer reduced motion get the browser's normal scrolling.
 */
import Lenis from 'lenis';

let lenis = null;
let locks = 0;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Start smooth scrolling. Safe to call more than once. */
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: false });
  if (locks > 0) lenis.stop();
}

/** Scroll to the element with this id, or to the top for 'top'. */
export function scrollToId(id, { immediate = false } = {}) {
  const target = id === 'top' ? 0 : document.getElementById(id);
  if (target === null) return;

  if (lenis) {
    lenis.scrollTo(target, { immediate, duration: 1.3 });
    return;
  }
  const behavior = immediate || prefersReducedMotion() ? 'auto' : 'smooth';
  if (target === 0) window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior });
}

/**
 * Freeze page scrolling. Returns a function that unfreezes it.
 * Locks stack, so two overlays at once don't fight each other.
 */
export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      document.documentElement.style.overflow = '';
      lenis?.start();
    }
  };
}
