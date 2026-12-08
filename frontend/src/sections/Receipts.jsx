/**
 * sections/Receipts.jsx
 *
 * "The receipts": the Awards section. Awards roll like end credits; below
 * them, certificates are pinned up like photos. Filter them by issuer, and
 * click one to see it full size with its verify link and PDF.
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Modal from '../components/ui/Modal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { awards, certImage, certificates } from '../content/receipts.js';

const filters = ['All', ...new Set(certificates.map((c) => c.group))];
const tilts = [-2, 1.5, -1, 2, -1.5, 1];

function Credits() {
  return (
    <dl className="mx-auto max-w-4xl">
      {awards.map((award, i) => (
        <motion.div
          key={award.role + award.org}
          className="grid gap-x-8 gap-y-0.5 py-3 text-center md:grid-cols-2 md:text-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
        >
          <dt className="narrow font-semibold text-ink/65 md:self-center md:text-right">{award.org}</dt>
          <dd className="display text-[clamp(1.75rem,3vw,2.5rem)]">{award.role}</dd>
        </motion.div>
      ))}
    </dl>
  );
}

function Certificate({ cert, index, onOpen }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <button
        type="button"
        onClick={() => onOpen(cert)}
        className="group block w-full text-left"
        style={{ rotate: `${tilts[index % tilts.length]}deg` }}
      >
        <span className="block border-[3px] border-ink bg-paper p-2 shadow-[6px_6px_0_var(--color-ink)] transition-[translate,rotate,box-shadow] duration-200 group-hover:-translate-y-1.5 group-hover:rotate-[-1deg] group-hover:shadow-[10px_10px_0_var(--color-red)]">
          <span className="block aspect-[4/3] overflow-hidden bg-ink/5">
            <img
              src={certImage(cert.id).thumb}
              alt=""
              loading="lazy"
              className={`h-full w-full ${cert.portrait ? 'object-cover object-top' : 'object-contain'}`}
            />
          </span>
          <span className="block px-1 pb-1 pt-3">
            <span className="block text-[0.95rem] font-bold leading-snug sm:text-base">{cert.title}</span>
            <span className="mt-1 block text-[0.8rem] text-ink/70 sm:text-sm">{cert.issuer}, {cert.date}</span>
            <span className={`mt-2 inline-block text-[0.8rem] font-bold sm:text-sm ${cert.grade.startsWith('Elite') ? 'text-red-deep' : 'text-ink/75'}`}>
              {cert.grade}
            </span>
          </span>
        </span>
      </button>
    </motion.li>
  );
}

function CertificateDetail({ cert }) {
  return (
    <div>
      <div className="border-b-[3px] border-ink bg-ink/5 p-4 pt-16 md:p-6 md:pt-16">
        <img
          src={certImage(cert.id).full}
          alt={`${cert.title} certificate awarded to Tamagno Roy`}
          className="mx-auto max-h-[60vh] w-auto border-2 border-ink object-contain"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="display text-[clamp(2rem,5vw,3rem)]">{cert.title}</h3>
        <p className="mt-2 text-ink/75">
          {cert.issuer}, {cert.date}
        </p>
        <p className="mt-1 font-bold text-red-deep">
          {cert.grade}
          {cert.score ? `, score ${cert.score}/100` : ''}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {cert.verify && (
            <a href={cert.verify} target="_blank" rel="noreferrer" className="btn btn-ink btn-sm">
              <Icon name="external" size={16} />
              Verify on NPTEL
            </a>
          )}
          {cert.pdf && (
            <a href={cert.pdf} target="_blank" rel="noreferrer" className="btn btn-outline-ink btn-sm">
              <Icon name="file" size={16} />
              Open the PDF
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Receipts() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const shown = filter === 'All' ? certificates : certificates.filter((c) => c.group === filter);
  const open = (cert) => {
    setSelected(cert);
    setIsOpen(true);
  };

  return (
    <section id="awards" className="section page-paper">
      <div className="container-x">
        <SectionHeader
          title="The receipts"
          subtitle="Awards and certificates, with proof. Because “trust me” doesn’t work on recruiters, or on Nick Fury."
        />

        <Credits />

        <div className="mt-24 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h3 className="display text-[clamp(2.25rem,5vw,3.5rem)]">Certificates</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
            {filters.map((name) => {
              const count = name === 'All' ? certificates.length : certificates.filter((c) => c.group === name).length;
              const active = filter === name;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(name)}
                  className={`btn btn-sm ${active ? 'btn-ink' : 'btn-outline-ink'}`}
                >
                  {name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((cert, index) => (
              <Certificate key={cert.id} cert={cert} index={index} onOpen={open} />
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <Modal open={isOpen} onClose={() => setIsOpen(false)} label={selected?.title ?? 'Certificate'} wide>
        {selected && <CertificateDetail cert={selected} />}
      </Modal>
    </section>
  );
}
