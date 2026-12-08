/**
 * components/layout/EasterEggs.jsx
 *
 * Renders nothing. Listens for the secret words (typed anywhere, or tapped in
 * the footer) and swaps the tab title while the visitor is on another tab.
 * The lines live in content/jokes.js; each word's `effect` picks what plays:
 *
 *   smash      the page shakes and flashes green (hulk)
 *   lightning  the hammer-thrower flies through (thor)
 *   iron       the armoured flyer streaks past (stark)
 *   web        the wall-crawler swings by (spidey)
 *   shield     the shield ricochets across (cap)
 *   portal     a sling-ring portal opens (strange)
 *   snap       jumps to the Infinity Stones and snaps (thanos)
 */
import { useEffect, useMemo, useRef } from 'react';
import { useSecretWords } from '../../hooks/useSecretWords.js';
import { useToast } from '../../hooks/useToast.js';
import { awayTitle, secretWords } from '../../content/jokes.js';
import { site } from '../../config/site.js';
import { duration } from '../../lib/format.js';
import { scrollToId } from '../../lib/smoothScroll.js';
import { openPortal, summonCameo } from '../../lib/cameos.js';

/** Other components trigger a word with: window.dispatchEvent(new CustomEvent(SECRET_EVENT, { detail: 'hulk' })) */
export const SECRET_EVENT = 'tr:secret';
/** The Infinity Stones section listens for this to perform the snap. */
export const SNAP_EVENT = 'tr:snap';

function hulkSmash() {
  const root = document.documentElement;
  root.classList.remove('hulk-smash');
  void root.offsetWidth; // restart the animation if it's typed twice
  root.classList.add('hulk-smash');
  setTimeout(() => root.classList.remove('hulk-smash'), 950);
}

const effects = {
  smash: hulkSmash,
  lightning: () => summonCameo('thor'),
  iron: () => summonCameo('iron'),
  web: () => summonCameo('spidey'),
  shield: () => summonCameo('shield'),
  portal: () => openPortal(),
  snap: () => {
    scrollToId('skills');
    setTimeout(() => window.dispatchEvent(new CustomEvent(SNAP_EVENT)), 900);
  },
};

export default function EasterEggs() {
  const toast = useToast();
  const startedAt = useRef(0);

  const handlers = useMemo(() => {
    const all = {};
    Object.entries(secretWords).forEach(([word, line]) => {
      all[word] = () => {
        if (line.effect) effects[line.effect]?.();
        // The snap brings its own lines.
        if (line.effect === 'snap') return;
        if (word === 'jarvis') {
          toast({
            ...line,
            text: line.text.replace('{time}', duration(Date.now() - startedAt.current)),
            action: { label: line.action, onClick: () => window.open(site.calendarUrl, '_blank', 'noopener') },
            duration: 9000,
          });
          return;
        }
        toast(line);
      };
    });
    return all;
  }, [toast]);

  useSecretWords(handlers);

  // Footer buttons fire the same handlers.
  useEffect(() => {
    startedAt.current = Date.now();
    const onSecret = (event) => handlers[event.detail]?.();
    window.addEventListener(SECRET_EVENT, onSecret);
    return () => window.removeEventListener(SECRET_EVENT, onSecret);
  }, [handlers]);

  // Change the tab title while the visitor is away.
  useEffect(() => {
    const original = document.title;
    const onVisibility = () => {
      document.title = document.hidden ? awayTitle : original;
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return null;
}
