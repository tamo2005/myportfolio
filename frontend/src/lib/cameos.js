/**
 * lib/cameos.js
 *
 * One place to trigger the site's set pieces from anywhere:
 *
 *   summonCameo('iron')            a hero flies across the screen
 *                                  ('iron' | 'thor' | 'shield' | 'spidey')
 *   comicSfx('Snap!', { x, y })    a comic sound effect pops up on screen
 *   openPortal({ x, y, target })   a sling-ring portal opens at (x, y); if
 *                                  target is a section id, the page jumps
 *                                  there while the portal covers the screen
 *
 * The layer that plays them is components/heroes/Cameos.jsx. Nothing plays
 * for people who prefer reduced motion; portals fall back to a plain scroll.
 */
import { prefersReducedMotion, scrollToId } from './smoothScroll.js';

export const CAMEO_EVENT = 'tr:cameo';
export const SFX_EVENT = 'tr:sfx';
export const PORTAL_EVENT = 'tr:portal';

const send = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));

export function summonCameo(hero) {
  if (prefersReducedMotion()) return;
  send(CAMEO_EVENT, { hero });
}

/** x and y are CSS lengths or pixel numbers; they default to the screen centre. */
export function comicSfx(text, { x = '50vw', y = '45vh', color = 'var(--color-caption)', size = 'lg', rotate = -8 } = {}) {
  if (prefersReducedMotion()) return;
  send(SFX_EVENT, { text, x, y, color, size, rotate });
}

export function openPortal({ x = window.innerWidth / 2, y = window.innerHeight / 2, target } = {}) {
  if (prefersReducedMotion()) {
    if (target) scrollToId(target);
    return;
  }
  send(PORTAL_EVENT, { x, y, target });
}
