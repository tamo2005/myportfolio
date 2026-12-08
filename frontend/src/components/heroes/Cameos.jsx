/**
 * components/heroes/Cameos.jsx
 *
 * The layer where heroes fly past. It plays whatever lib/cameos.js asks for
 * (fly-bys, comic sound effects and portals) and adds a few on its own:
 *
 *   the intro ends               the armoured flyer streaks across the hero
 *   "The phases" comes into view  the star shield ricochets across
 *   "The receipts"                the hammer-thrower flies through with lightning
 *   "The lab"                     the wall-crawler swings past on a web
 *
 * Each plays once per visit. Everything is pointer-events: none, so it never
 * gets in the way of a click.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { IronArt, ShieldArt, SpiderArt, ThorArt } from './HeroArt.jsx';
import { CAMEO_EVENT, PORTAL_EVENT, SFX_EVENT, comicSfx, summonCameo } from '../../lib/cameos.js';
import { prefersReducedMotion, scrollToId } from '../../lib/smoothScroll.js';

const SECTION_CAMEOS = { experience: 'shield', awards: 'thor', github: 'spidey' };

let nextId = 0;

/* ── Fly-bys ── */

function IronFlyby({ onDone }) {
  return (
    <motion.div
      className="absolute left-0 top-0"
      style={{ width: 'clamp(200px, 28vw, 400px)' }}
      initial={{ x: '-40vw', y: '78vh', rotate: -6 }}
      animate={{ x: ['-40vw', '40vw', '125vw'], y: ['78vh', '44vh', '4vh'], rotate: [-6, -12, -22] }}
      transition={{ duration: 2.6, ease: 'easeInOut' }}
      onAnimationComplete={onDone}
    >
      <div className="cameo-trail cameo-trail--iron" />
      <IronArt className="relative block w-full" />
    </motion.div>
  );
}

function ThorFlyby({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => comicSfx('Krakoom!', { x: '48vw', y: '18vh', color: '#9fe8ff', rotate: -6 }), 850);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <motion.div
        className="fixed inset-0 bg-[#d6f3ff]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0, 0.3, 0] }}
        transition={{ duration: 0.8, times: [0, 0.1, 0.3, 0.45, 1] }}
      />
      <motion.div
        className="absolute left-0 top-0"
        style={{ width: 'clamp(220px, 30vw, 430px)' }}
        initial={{ x: '-45vw', y: '34vh', rotate: 5 }}
        animate={{ x: ['-45vw', '40vw', '125vw'], y: ['34vh', '20vh', '30vh'], rotate: [5, -4, 3] }}
        transition={{ duration: 2.3, ease: 'easeInOut' }}
        onAnimationComplete={onDone}
      >
        <div className="cameo-trail cameo-trail--thor" />
        <ThorArt className="relative block w-full" />
      </motion.div>
    </>
  );
}

function ShieldFlyby({ onDone }) {
  useEffect(() => {
    const first = setTimeout(() => comicSfx('Clang!', { x: '30vw', y: '76vh', rotate: -10 }), 720);
    const second = setTimeout(() => comicSfx('Clang!', { x: '62vw', y: '18vh', rotate: 8 }), 1450);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);
  return (
    <motion.div
      className="absolute left-0 top-0 -ml-12 -mt-12"
      style={{ width: 'clamp(84px, 9vw, 120px)' }}
      initial={{ x: '-20vw', y: '22vh', rotate: 0 }}
      animate={{ x: ['-20vw', '30vw', '62vw', '120vw'], y: ['22vh', '76vh', '18vh', '68vh'], rotate: [0, 900, 1800, 2700] }}
      transition={{ duration: 2.2, ease: 'linear', times: [0, 0.34, 0.67, 1] }}
      onAnimationComplete={onDone}
    >
      <ShieldArt className="block w-full drop-shadow-[0_6px_0_rgb(0_0_0/0.35)]" />
    </motion.div>
  );
}

function SpideyFlyby({ onDone }) {
  useEffect(() => {
    comicSfx('Thwip!', { x: '24vw', y: '40vh', color: 'var(--color-paper)', rotate: -12 });
  }, []);
  return (
    // A pendulum: the web hangs from a point above the screen and swings across.
    <motion.div
      className="absolute"
      style={{ left: '50vw', top: '-14vh', height: '80vh', transformOrigin: 'top center' }}
      initial={{ rotate: 64 }}
      animate={{ rotate: [64, -50, -72], opacity: [1, 1, 0] }}
      transition={{ duration: 2.1, times: [0, 0.82, 1], ease: [0.45, 0, 0.55, 1] }}
      onAnimationComplete={onDone}
    >
      <div className="absolute left-0 top-0 h-full w-0.5 -translate-x-1/2 bg-paper shadow-[0_0_0_1px_rgb(0_0_0/0.6)]" />
      <div className="absolute left-0 top-full -translate-x-1/2 translate-y-[-10%]" style={{ width: 'clamp(56px, 6vw, 84px)' }}>
        <SpiderArt pose="swing" className="block w-full" />
      </div>
    </motion.div>
  );
}

const flybys = { iron: IronFlyby, thor: ThorFlyby, shield: ShieldFlyby, spidey: SpideyFlyby };

/* ── Comic sound effects ── */

function SfxPop({ text, x, y, color, size, rotate, onDone }) {
  return (
    <motion.span
      className={`sfx-pop ${size === 'xl' ? 'sfx-pop--xl' : ''}`}
      // Motion owns the transform, so the centring offset goes through it too.
      style={{ left: x, top: y, color, rotate: `${rotate}deg`, x: '-50%', y: '-50%' }}
      initial={{ scale: 0.2, opacity: 0 }}
      animate={{ scale: [0.2, 1.15, 1, 1.05], opacity: [0, 1, 1, 0] }}
      transition={{ duration: size === 'xl' ? 1.3 : 0.95, times: [0, 0.18, 0.7, 1], ease: 'easeOut' }}
      onAnimationComplete={onDone}
    >
      {text}
    </motion.span>
  );
}

/* ── The sling-ring portal ── */

const PORTAL_SIZE = 240;
const PORTAL_MS = 1150;
const PORTAL_JUMP_AT = 0.52; // when the screen is fully covered

function Portal({ x, y, target, onDone }) {
  // How big the ring must grow to cover the farthest corner of the screen.
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const cover = (reach * 2.2) / PORTAL_SIZE;

  useEffect(() => {
    if (!target) return undefined;
    const timer = setTimeout(() => scrollToId(target, { immediate: true }), PORTAL_MS * PORTAL_JUMP_AT);
    return () => clearTimeout(timer);
  }, [target]);

  return (
    <>
      {/* The other side: covers the screen while the page jumps */}
      <motion.div
        className="fixed inset-0"
        style={{ background: `radial-gradient(circle at ${x}px ${y}px, #3a1500 0%, #120600 45%, #000 80%)` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: PORTAL_MS / 1000, times: [0, 0.3, 0.46, 0.58, 1] }}
      />
      <motion.div
        className="portal"
        style={{ left: x - PORTAL_SIZE / 2, top: y - PORTAL_SIZE / 2, width: PORTAL_SIZE, height: PORTAL_SIZE }}
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1, 1.1, cover], opacity: [1, 1, 1, 0] }}
        transition={{ duration: PORTAL_MS / 1000, times: [0, 0.3, 0.46, 1], ease: 'easeInOut' }}
        onAnimationComplete={onDone}
      >
        <div className="portal-ring" />
        <div className="portal-ring portal-ring--inner" />
      </motion.div>
    </>
  );
}

export default function Cameos({ ready }) {
  const [items, setItems] = useState([]);
  const played = useRef(new Set());

  const add = useCallback((item) => setItems((list) => [...list, { id: nextId++, ...item }]), []);
  const remove = useCallback((id) => setItems((list) => list.filter((item) => item.id !== id)), []);

  // Requests from anywhere on the site.
  useEffect(() => {
    const onCameo = (event) => {
      const { hero } = event.detail;
      // One of each hero at a time is plenty.
      setItems((list) => (list.some((item) => item.kind === 'cameo' && item.hero === hero) ? list : [...list, { id: nextId++, kind: 'cameo', hero }]));
    };
    const onSfx = (event) => add({ kind: 'sfx', ...event.detail });
    const onPortal = (event) => add({ kind: 'portal', ...event.detail });
    window.addEventListener(CAMEO_EVENT, onCameo);
    window.addEventListener(SFX_EVENT, onSfx);
    window.addEventListener(PORTAL_EVENT, onPortal);
    return () => {
      window.removeEventListener(CAMEO_EVENT, onCameo);
      window.removeEventListener(SFX_EVENT, onSfx);
      window.removeEventListener(PORTAL_EVENT, onPortal);
    };
  }, [add]);

  // The flyer greets the visitor when the intro hands over to the page.
  useEffect(() => {
    if (!ready || played.current.has('intro')) return undefined;
    played.current.add('intro');
    const timer = setTimeout(() => summonCameo('iron'), 1400);
    return () => clearTimeout(timer);
  }, [ready]);

  // One cameo per section, the first time it scrolls into view.
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!entry.isIntersecting || played.current.has(id)) return;
          played.current.add(id);
          observer.unobserve(entry.target);
          summonCameo(SECTION_CAMEOS[id]);
        });
      },
      { threshold: 0.2 },
    );
    Object.keys(SECTION_CAMEOS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div className="pointer-events-none fixed inset-0 z-90 overflow-hidden" aria-hidden="true">
      {items.map((item) => {
        if (item.kind === 'cameo') {
          const Flyby = flybys[item.hero];
          return Flyby ? <Flyby key={item.id} onDone={() => remove(item.id)} /> : null;
        }
        if (item.kind === 'sfx') return <SfxPop key={item.id} {...item} onDone={() => remove(item.id)} />;
        if (item.kind === 'portal') return <Portal key={item.id} {...item} onDone={() => remove(item.id)} />;
        return null;
      })}
    </div>
  );
}
