/**
 * components/ui/SectionHeader.jsx
 * A section's big title and one-line description. The title's words rise
 * out of a mask the first time it scrolls into view.
 */
import { motion } from 'motion/react';

const word = {
  hidden: { y: '108%' },
  show: { y: '0%', transition: { duration: 0.65, ease: [0.2, 0.9, 0.1, 1] } },
};

export function RevealTitle({ text, as = 'h2', className = '' }) {
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em] align-bottom">
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}

export default function SectionHeader({ title, subtitle, className = '', children }) {
  return (
    <header className={`mb-12 md:mb-16 ${className}`}>
      <RevealTitle text={title} className="display section-title" />
      {subtitle && <p className="lead mt-5 max-w-[40rem] opacity-80">{subtitle}</p>}
      {children}
    </header>
  );
}
