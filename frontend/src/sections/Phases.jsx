/**
 * sections/Phases.jsx
 *
 * "The phases": the Experience section as an MCU-style phase timeline.
 * The red line fills as you scroll, and each phase marker lights up when
 * the line reaches it.
 */
import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { phaseNames, phases } from '../content/phases.js';
import { scrollToId } from '../lib/smoothScroll.js';

function Phase({ phase, index }) {
  const ref = useRef(null);
  const reached = useInView(ref, { margin: '0px 0px -45% 0px' });

  return (
    <li ref={ref} className="relative grid gap-x-12 gap-y-3 pb-16 pl-10 last:pb-0 lg:grid-cols-[12rem_1fr] lg:pl-0">
      {/* Marker on the line */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-2 h-[18px] w-[18px] rotate-45 border-[3px] transition-colors duration-500 lg:left-[calc(12rem+1.5rem-9px)] ${
          reached ? (phase.upcoming ? 'border-caption bg-ink' : 'border-red bg-red') : 'border-paper/35 bg-ink'
        }`}
      />

      <div className="lg:pr-6 lg:text-right">
        <p className={`display text-[2rem] transition-colors duration-500 ${reached ? 'text-red-text' : 'text-paper/45'}`}>
          Phase {phaseNames[index]}
        </p>
        <p className="narrow font-semibold text-paper/65">{phase.when}</p>
      </div>

      <motion.div
        className="lg:pl-6"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.2, 0.9, 0.1, 1] }}
      >
        <h3 className={`text-[1.6rem] font-extrabold leading-tight ${phase.upcoming ? 'text-caption' : ''}`}>{phase.title}</h3>
        <p className="mt-1 font-semibold text-paper/70">{phase.org}</p>
        <ul className="mt-4 max-w-[42rem] space-y-2 text-paper/85">
          {phase.points.map((point) => (
            <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:bg-red">
              {point}
            </li>
          ))}
        </ul>
        {phase.aside && <p className="mt-4 max-w-[42rem] italic text-paper/60">{phase.aside}</p>}
        {phase.upcoming && (
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollToId('contact');
            }}
            className="btn btn-red mt-6"
          >
            Get in touch
          </a>
        )}
      </motion.div>
    </li>
  );
}

export default function Phases() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="section bg-ink">
      <div className="container-x">
        <SectionHeader title="The phases" subtitle="Experience and education, in the order it happened. Every hero gets a multi-phase saga." />

        <div className="relative">
          {/* The timeline line and its red fill */}
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-[3px] bg-paper/15 lg:left-[calc(12rem+1.5rem-1.5px)]">
            <motion.div className="h-full w-full origin-top bg-red" style={{ scaleY: fill }} />
          </div>

          <ol ref={listRef}>
            {phases.map((phase, index) => (
              <Phase key={phase.id} phase={phase} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
