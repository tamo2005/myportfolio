/**
 * sections/Origin.jsx
 *
 * "Origin story": the About section, laid out as a comic page. The panels are
 * inked in reading order the first time the page scrolls into view, then the
 * captions, speech bubbles and sound effects pop in.
 */
import { motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { Bubble, Caption, Sfx } from '../components/ui/Comic.jsx';
import { origin } from '../content/profile.js';

const page = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };

const panel = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  show: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.7, ease: [0.7, 0, 0.2, 1] } },
};

function Panel({ className = '', children }) {
  return (
    <motion.div variants={panel} className={`panel ${className}`}>
      {children}
    </motion.div>
  );
}

function PowerGrid() {
  const { title, note, max, stats } = origin.powerGrid;
  return (
    <>
      <h3 className="display text-4xl">{title}</h3>
      <p className="narrow text-sm font-semibold opacity-70">{note}</p>
      <dl className="mt-5 space-y-2.5">
        {stats.map((stat, row) => (
          <div key={stat.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <dt className="text-[0.95rem] font-semibold">{stat.label}</dt>
            <dd className="flex gap-0.5 @2xs:gap-1" aria-label={`${stat.value} out of ${max}`}>
              {Array.from({ length: max }, (_, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className={`block h-4 w-3 border-2 border-ink @2xs:h-5 @2xs:w-4 ${i < stat.value ? 'bg-red' : 'bg-paper'}`}
                  variants={{
                    hidden: { scaleY: 0 },
                    show: { scaleY: 1, transition: { delay: 0.6 + row * 0.08 + i * 0.04 } },
                  }}
                  style={{ originY: 1 }}
                />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function Origin() {
  const { photo, file, powers, weakness, mission } = origin;

  return (
    <section id="about" className="section page-paper">
      <div className="container-x">
        <SectionHeader title={origin.title} subtitle={origin.subtitle} />

        <motion.div
          className="origin-grid"
          variants={page}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* The hero shot: a cut-out on a comic-cover sunburst */}
          <Panel className="origin-photo group min-h-[30rem] bg-red">
            <div className="origin-burst absolute inset-0" aria-hidden="true" />
            <div className="dots absolute inset-0 [mask-image:linear-gradient(to_top,#000,transparent_55%)]" style={{ '--dot': 'rgb(0 0 0 / 0.35)', '--dot-size': '9px' }} aria-hidden="true" />
            <img
              src={photo.cutout}
              alt={photo.alt}
              width="720"
              height="1026"
              loading="lazy"
              className="origin-cutout absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2"
            />
            <Caption className="absolute left-0 top-0 border-l-0 border-t-0">{photo.caption}</Caption>
            {/* The bubble sits on the shirt, below the chin, and points up at the mouth,
                so it never covers the face at any screen size. */}
            <div className="absolute left-3 top-[40%] max-w-[15rem]">
              <Bubble tail="up">{photo.bubble}</Bubble>
            </div>
          </Panel>

          {/* Hero file */}
          <Panel className="origin-file dots-corner @container p-6 md:p-8">
            <h3 className="display text-4xl">{file.title}</h3>
            <dl className="mt-5 divide-y-2 divide-dotted divide-ink/30">
              {file.rows.map((row) => (
                // Label above the value in a narrow panel, side by side in a wide one.
                <div key={row.label} className="grid gap-1 py-2.5 @md:grid-cols-[8rem_1fr] @md:gap-4">
                  <dt className="narrow font-bold text-red-deep">{row.label}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          {/* Powers */}
          <Panel className="origin-powers panel--red p-6 md:p-8">
            <h3 className="display text-4xl">{powers.title}</h3>
            <p className="mt-3 text-lg font-semibold leading-snug">{powers.text}</p>
            <div className="mt-6 text-right">
              <Sfx>{powers.sfx}</Sfx>
            </div>
          </Panel>

          {/* Weakness */}
          <Panel className="origin-weakness dots flex flex-col justify-between p-6" >
            <div>
              <h3 className="display text-4xl">{weakness.title}</h3>
              <p className="mt-3 text-lg font-semibold leading-snug">{weakness.text}</p>
            </div>
            <div className="mt-6">
              <Sfx rotate={6} className="!text-red">{weakness.sfx}</Sfx>
            </div>
          </Panel>

          {/* Power grid */}
          <Panel className="origin-stats @container p-6 md:p-8">
            <PowerGrid />
          </Panel>

          {/* Current mission */}
          <Panel className="origin-mission panel--ink flex flex-col justify-between gap-8 p-6 md:flex-row md:items-end md:p-8">
            <div className="max-w-md">
              <h3 className="display text-4xl text-caption">{mission.title}</h3>
              <p className="mt-3 text-lg leading-snug text-paper/90">{mission.text}</p>
            </div>
            <div className="self-start md:self-auto">
              <Bubble tail="left">{mission.quote}</Bubble>
            </div>
          </Panel>
        </motion.div>
      </div>
    </section>
  );
}
