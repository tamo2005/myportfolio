/**
 * sections/Stones.jsx
 *
 * "Infinity stones": the Skills section. Six skill areas, one stone each.
 * Click a stone and it flies into the tray. Collect all six and the Snap
 * button appears. The snap plays like the end of Endgame: the stones charge,
 * the screen shakes and loses its colour, half the skills turn to dust, then
 * Tony snaps back and every skill returns.
 *
 * Typing "thanos" anywhere collects every stone and snaps (see EasterEggs).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Gem from '../components/ui/Gem.jsx';
import { useToast } from '../hooks/useToast.js';
import { disintegrate } from '../lib/dust.js';
import { stones } from '../content/stones.js';
import { snapLines } from '../content/jokes.js';
import { SNAP_EVENT } from '../components/layout/EasterEggs.jsx';
import { comicSfx, summonCameo } from '../lib/cameos.js';
import { duckMusic } from '../lib/themeMusic.js';

const allChips = stones.flatMap((stone) => stone.skills.map((skill) => `${stone.id}:${skill}`));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** A short screen shake, the same one Hulk uses. */
function shakeScreen() {
  const root = document.documentElement;
  root.classList.add('snap-shake');
  setTimeout(() => root.classList.remove('snap-shake'), 550);
}

/** Pick half the skills at random, the way the snap does. */
function pickHalf() {
  const shuffled = [...allChips].sort(() => Math.random() - 0.5);
  return new Set(shuffled.slice(0, Math.floor(shuffled.length / 2)));
}

function Tray({ collected, phase, onSnap }) {
  const ready = collected.length === stones.length;
  return (
    <div className="flex flex-col items-start gap-4 lg:items-end">
      <p className="font-semibold text-paper/75" aria-live="polite">
        {ready ? 'All six stones. You know what to do.' : `Stones collected: ${collected.length} of ${stones.length}`}
      </p>
      <div className={`flex items-center gap-2 border border-paper/15 p-2.5 ${phase === 'charging' ? 'is-charging' : ''}`}>
        {stones.map((stone, i) => (
          <span key={stone.id} className="tray-gem grid h-9 w-9 place-items-center" style={{ '--i': `${i * 0.12}s`, '--stone': stone.color }}>
            {collected.includes(stone.id) ? (
              <Gem color={stone.color} size={30} layoutId={`gem-${stone.id}`} />
            ) : (
              <span className="gem-socket gem-socket--sm" />
            )}
          </span>
        ))}
      </div>
      <AnimatePresence>
        {ready && (
          <motion.button
            type="button"
            onClick={onSnap}
            disabled={phase !== 'idle'}
            className="btn border-caption bg-caption font-sfx text-2xl tracking-wider text-ink"
            style={{ '--btn-shadow': 'var(--color-red)' }}
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: -3 }}
            exit={{ scale: 0, rotate: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 14 }}
          >
            Snap!
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function StoneCell({ stone, collected, dusted, revived, phase, onCollect }) {
  return (
    <article className="stone-cell flex flex-col" style={{ '--stone': stone.color }}>
      <div className="flex items-start justify-between gap-4">
        <button
          type="button"
          onClick={() => onCollect(stone.id)}
          disabled={collected || phase !== 'idle'}
          aria-pressed={collected}
          aria-label={collected ? `${stone.name} collected` : `Collect the ${stone.name}`}
          className="-m-2 p-2 transition-transform enabled:hover:scale-110 enabled:hover:-rotate-6 enabled:active:scale-95 disabled:cursor-default"
        >
          {collected ? <span className="gem-socket" /> : <Gem color={stone.color} layoutId={`gem-${stone.id}`} />}
        </button>
        <p className="stone-label narrow text-right font-bold">
          {stone.name}
          <span className="block font-medium text-paper/55">{collected ? 'Collected' : 'Click to collect'}</span>
        </p>
      </div>

      <h3 className="display mt-6 text-[2.6rem]">{stone.area}</h3>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${stone.area} skills`}>
        {stone.skills.map((skill, i) => {
          const key = `${stone.id}:${skill}`;
          const state = dusted.has(key) ? 'is-dusting' : revived.has(key) ? 'is-restored' : '';
          return (
            <li
              key={key}
              data-chip={key}
              className={`chip ${state}`}
              style={{ '--delay': `${(i % 3) * 0.12}s`, animationDelay: state === 'is-restored' ? `${i * 0.05}s` : undefined }}
            >
              {skill}
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-[0.98rem] italic text-paper/70">{stone.note}</p>
    </article>
  );
}

export default function Stones() {
  const [collected, setCollected] = useState([]);
  const [phase, setPhase] = useState('idle'); // idle | snapping | restoring
  const [dusted, setDusted] = useState(() => new Set());
  const [revived, setRevived] = useState(() => new Set());
  const [flash, setFlash] = useState(null); // null | 'white' | 'iron'
  const [gray, setGray] = useState(false);
  const gridRef = useRef(null);
  const toast = useToast();

  const collect = (id) => {
    if (phase !== 'idle') return;
    setCollected((list) => (list.includes(id) ? list : [...list, id]));
  };

  const snap = useCallback(async () => {
    // 1. The stones in the tray light up, one after another.
    setPhase('charging');
    await wait(1100);

    // 2. Snap: sound effect, shake, flash, and the colour drains away.
    setPhase('snapping');
    duckMusic(true); // the score cuts out with the snap
    comicSfx('Snap!', { size: 'xl', rotate: -6 });
    shakeScreen();
    setFlash('white');
    setGray(true);
    toast(snapLines.start);

    // 3. Half the skills turn to dust.
    const doomed = pickHalf();
    setDusted(doomed);
    await wait(30); // let React apply the dusting class, then scatter the particles
    const elements = [...doomed]
      .map((key) => gridRef.current?.querySelector(`[data-chip="${CSS.escape(key)}"]`))
      .filter(Boolean);
    const fading = setTimeout(() => toast(snapLines.fading), 900);
    await disintegrate(elements);
    await wait(900);
    clearTimeout(fading);

    // 4. Tony snaps back. Everything returns, and he flies off.
    setPhase('restoring');
    duckMusic(false); // and swells back with Tony
    comicSfx('Snap!', { size: 'xl', color: '#f2b705', rotate: 6 });
    setFlash('iron');
    toast(snapLines.restore);
    summonCameo('iron');
    setRevived(doomed);
    setDusted(new Set());
    setCollected([]);
    await wait(1600);
    setRevived(new Set());
    setPhase('idle');
  }, [toast]);

  // The "thanos" secret word: collect everything, then snap.
  const snapRef = useRef(snap);
  useEffect(() => {
    snapRef.current = snap;
  }, [snap]);
  useEffect(() => {
    const onSnap = () => {
      setCollected(stones.map((s) => s.id));
      setTimeout(() => snapRef.current(), 1100);
    };
    window.addEventListener(SNAP_EVENT, onSnap);
    return () => window.removeEventListener(SNAP_EVENT, onSnap);
  }, []);

  return (
    <section id="skills" className="section bg-ink">
      {flash && (
        <div
          key={flash}
          className={`snap-flash ${flash === 'iron' ? 'snap-flash--iron' : ''}`}
          aria-hidden="true"
          onAnimationEnd={() => setFlash(null)}
        />
      )}
      {gray && <div className="snap-gray" aria-hidden="true" onAnimationEnd={() => setGray(false)} />}
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 lg:flex-row lg:items-end">
          <SectionHeader
            className="!mb-0"
            title="Infinity stones"
            subtitle="My skills, sorted into six stones. Click a stone to collect it. Collect all six, and you know what comes next."
          />
          <Tray collected={collected} phase={phase} onSnap={snap} />
        </div>

        <div ref={gridRef} className="stones-grid">
          {stones.map((stone) => (
            <StoneCell
              key={stone.id}
              stone={stone}
              collected={collected.includes(stone.id)}
              dusted={dusted}
              revived={revived}
              phase={phase}
              onCollect={collect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
