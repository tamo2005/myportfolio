/**
 * sections/Jarvis.jsx
 *
 * "My J.A.R.V.I.S.": how Tamagno works with AI. A heads-up display with a
 * spinning reactor ring, a short conversation that types itself out, and four
 * cards on what the AI does, and what it doesn't.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { ai } from '../content/ai.js';

/** Types the conversation out one line at a time. */
function Console() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView || reduce || line >= ai.console.length) return undefined;
    const full = ai.console[line].text.length;
    if (chars < full) {
      const timer = setTimeout(() => setChars((c) => c + 2), 22);
      return () => clearTimeout(timer);
    }
    const pause = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, 520);
    return () => clearTimeout(pause);
  }, [inView, reduce, line, chars]);

  const shown = reduce ? ai.console.length : line + 1;

  return (
    <div ref={ref} className="hud relative overflow-hidden p-5 font-mono text-[0.95rem] leading-relaxed md:p-7">
      {inView && <div className="scanline" aria-hidden="true" />}
      <ol className="sr-only">
        {ai.console.map((entry) => (
          <li key={entry.text}>{entry.who === 'me' ? 'Tamagno' : 'J.A.R.V.I.S.'}: {entry.text}</li>
        ))}
      </ol>
      <ol aria-hidden="true" className="min-h-[11rem] space-y-3">
        {inView &&
          ai.console.slice(0, shown).map((entry, i) => {
            const text = reduce || i < line ? entry.text : entry.text.slice(0, chars);
            return (
              <li key={entry.text} className={entry.who === 'me' ? 'text-paper' : 'text-arc'}>
                <span className="mr-2 opacity-60">{entry.who === 'me' ? 'TR  >' : 'JRVS>'}</span>
                {text}
                {i === line && !reduce && <span className="cursor-blink">▌</span>}
              </li>
            );
          })}
      </ol>
    </div>
  );
}

/** The spinning heads-up rings behind the console. */
function ReactorRings() {
  return (
    <svg viewBox="0 0 200 200" className="reactor pointer-events-none absolute -right-24 -top-24 w-[26rem] opacity-40 md:-right-16" aria-hidden="true">
      <g fill="none" stroke="var(--color-arc)">
        <circle className="reactor-ring" cx="100" cy="100" r="96" strokeWidth="0.6" strokeDasharray="2 6" />
        <circle className="reactor-ring reactor-ring--rev" cx="100" cy="100" r="80" strokeWidth="5" strokeDasharray="30 12 6 12" opacity="0.5" />
        <circle className="reactor-ring" cx="100" cy="100" r="62" strokeWidth="1" strokeDasharray="60 8" />
        <circle cx="100" cy="100" r="40" strokeWidth="2" opacity="0.6" />
        <circle cx="100" cy="100" r="18" fill="var(--color-arc)" fillOpacity="0.25" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function Jarvis() {
  return (
    <section id="ai" className="section relative bg-ink">
      <ReactorRings />
      <div className="container-x relative">
        <SectionHeader title={ai.title} subtitle={ai.subtitle} />

        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:items-start">
          <Console />

          <ul className="grid gap-5 sm:grid-cols-2">
            {ai.cards.map((card, index) => (
              <motion.li
                key={card.id}
                className={`hud flex flex-col p-5 md:p-6 ${card.id === 'the-rule' ? 'bg-arc/10' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
              >
                <h3 className="text-xl font-extrabold text-paper">{card.title}</h3>
                <p className="mt-2 text-paper/75">{card.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Keywords">
                  {card.tags.map((tag) => (
                    <li key={tag} className="border border-arc/40 px-2 py-0.5 font-mono text-xs text-arc">
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
