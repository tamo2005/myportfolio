/**
 * sections/Briefing.jsx
 *
 * "The briefing": the 30-second version for recruiters, styled as a personnel
 * file. When it scrolls into view the black redaction bars wipe away one line
 * at a time, like a file being declassified. The text is always in the page,
 * so screen readers and search engines get it straight away.
 */
import { motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import { briefing } from '../content/profile.js';
import { site } from '../config/site.js';

const file = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } };

const redaction = {
  hidden: { scaleX: 1 },
  show: { scaleX: 0, transition: { duration: 0.45, ease: [0.7, 0, 0.2, 1] } },
};

export default function Briefing() {
  return (
    <section id="brief" className="section bg-ink">
      <div className="container-x">
        <SectionHeader title={briefing.title} subtitle={briefing.subtitle} />

        <motion.div
          className="relative border-[3px] border-ink bg-paper text-ink shadow-[10px_10px_0_var(--color-red)]"
          initial={{ opacity: 0, y: 40, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.2, 0.9, 0.1, 1] }}
        >
          {/* File header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-5 py-3 text-paper md:px-8">
            <p className="narrow font-bold uppercase tracking-[0.18em]">Personnel file · {site.name}</p>
            <motion.span
              className="stamp !border-caption !text-caption"
              initial={{ scale: 2.2, opacity: 0, rotate: -18 }}
              whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4, type: 'spring', stiffness: 420, damping: 16 }}
            >
              {briefing.stamp}
            </motion.span>
          </div>

          <motion.dl
            className="dots-corner grid gap-x-10 px-5 py-6 md:grid-cols-2 md:px-8 md:py-8"
            variants={file}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            {briefing.facts.map((fact) => (
              <div key={fact.label} className="border-b-2 border-dotted border-ink/25 py-3.5">
                <dt className="narrow text-sm font-bold uppercase tracking-wider text-red-deep">{fact.label}</dt>
                <dd className="relative mt-1 text-[1.05rem] font-semibold leading-snug">
                  {fact.value}
                  <motion.span aria-hidden="true" variants={redaction} className="absolute inset-y-0 -left-1 -right-1 origin-right bg-ink" />
                </dd>
              </div>
            ))}
          </motion.dl>

          <div className="flex flex-wrap gap-3 border-t-[3px] border-ink px-5 py-5 md:px-8">
            <a href={site.resumeUrl} download={site.resumeFileName} className="btn btn-ink btn-sm">
              <Icon name="download" size={18} />
              Download résumé
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-outline-ink btn-sm">
              <Icon name="mail" size={18} />
              Email me
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-ink btn-sm">
              <Icon name="linkedin" size={18} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
