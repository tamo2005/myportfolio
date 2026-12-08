/**
 * sections/Missions.jsx
 *
 * "Mission files": the Projects section. Each project is a comic panel with
 * a caption-box joke, a status stamp and links. "Read the brief" opens the
 * full write-up in a modal. Below them, "Field missions" covers team work
 * from internships, without links. A wall-crawler hangs over the lot.
 */
import { useState } from 'react';
import { motion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import TiltPanel from '../components/ui/TiltPanel.jsx';
import Modal from '../components/ui/Modal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Bubble, Caption, Stamp } from '../components/ui/Comic.jsx';
import SpiderCameo from '../components/heroes/SpiderCameo.jsx';
import { fieldMissions, projects } from '../content/projects.js';

const tones = {
  paper: { panel: '', button: 'btn-ink', link: 'btn-outline-ink', shadow: 'hover:shadow-[9px_9px_0_var(--color-ink)]' },
  yellow: { panel: 'panel--yellow', button: 'btn-ink', link: 'btn-outline-ink', shadow: 'hover:shadow-[9px_9px_0_var(--color-ink)]' },
  red: { panel: 'panel--red', button: 'btn-paper', link: 'btn-ghost', shadow: 'hover:shadow-[9px_9px_0_var(--color-ink)]' },
  ink: { panel: 'panel--ink', button: 'btn-red', link: 'btn-ghost', shadow: 'hover:shadow-[9px_9px_0_var(--color-red)]' },
};

function ProjectLinks({ links, className }) {
  return (
    <>
      {links.repo && (
        <a href={links.repo} target="_blank" rel="noreferrer" className={`btn btn-sm ${className}`}>
          <Icon name="github" size={16} />
          Code
        </a>
      )}
      {links.live && (
        <a href={links.live} target="_blank" rel="noreferrer" className={`btn btn-sm ${className}`}>
          <Icon name="external" size={16} />
          Live site
        </a>
      )}
    </>
  );
}

function MissionPanel({ project, large, onOpen, index }) {
  const tone = tones[project.tone] ?? tones.paper;
  const onDark = project.tone === 'red' || project.tone === 'ink';

  return (
    <TiltPanel
      className={`panel flex flex-col transition-shadow duration-200 ${tone.panel} ${tone.shadow}`}
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 160, damping: 20, delay: (index % 3) * 0.08 }}
    >
      <Caption className="self-start border-l-0 border-t-0">{project.tagline}</Caption>

      <div className={`flex flex-1 flex-col ${large ? 'p-6 md:p-9' : 'p-6'}`}>
        {/* Wraps, so on a narrow phone the stamp drops under a long title instead of off the card. */}
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <h3 className={`display min-w-0 ${large ? 'text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.95]' : 'text-[2.25rem] leading-[0.98]'}`}>{project.title}</h3>
          <div className="mt-2 shrink-0">
            <Stamp status={project.status} onDark={onDark} />
          </div>
        </div>

        <p className={`mt-3 ${large ? 'lead max-w-[36rem]' : ''} ${onDark ? 'text-paper/90' : 'text-ink/85'}`}>
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
          {project.tech.slice(0, large ? 7 : 4).map((tech) => (
            <li key={tech} className="tag">{tech}</li>
          ))}
          {!large && project.tech.length > 4 && (
            <li className="tag border-dashed">+{project.tech.length - 4} more</li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          <button type="button" onClick={() => onOpen(project)} className={`btn btn-sm ${tone.button}`}>
            Read the brief
          </button>
          <ProjectLinks links={project.links} className={tone.link} />
        </div>
      </div>
    </TiltPanel>
  );
}

function Brief({ project }) {
  return (
    <article>
      <div className="panel--red border-b-[3px] border-ink p-6 pr-16 md:p-9 md:pr-20">
        <p className="narrow font-bold opacity-85">Mission brief</p>
        <h3 className="display mt-1 text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.95]">{project.title}</h3>
        <div className="mt-4">
          <Stamp status={project.status} onDark />
        </div>
      </div>

      <div className="space-y-7 p-6 md:p-9">
        <Bubble animate={false}>{project.tagline}</Bubble>

        <p className="lead pt-3">{project.summary}</p>

        <div>
          <h4 className="display text-2xl">What it does</h4>
          <ul className="mt-3 space-y-2">
            {project.details.map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" size={20} className="mt-0.5 shrink-0 text-red" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="display text-2xl">My role</h4>
            <p className="mt-2">{project.role}</p>
          </div>
          <div>
            <h4 className="display text-2xl">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech} className="tag">{tech}</li>
              ))}
            </ul>
          </div>
        </div>

        {(project.links.repo || project.links.live) && (
          <div className="flex flex-wrap gap-2 border-t-2 border-dotted border-ink/30 pt-6">
            <ProjectLinks links={project.links} className="btn-ink" />
          </div>
        )}
      </div>
    </article>
  );
}

const fieldTones = { red: 'panel--red', ink: 'panel--ink', yellow: 'panel--yellow', paper: '' };

/*
 * The panel wipes in from the left. A fully clipped element never counts as
 * "in view", so the unclipped wrapper is what gets watched and the wipe is
 * passed down to the panel as a variant.
 */
const wipe = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  shown: (index) => ({
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.7, delay: index * 0.12, ease: [0.7, 0, 0.2, 1] },
  }),
};

function FieldMission({ item, index }) {
  const dark = item.tone === 'red' || item.tone === 'ink';
  return (
    <motion.div className="flex" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
      <motion.article
        className={`panel flex w-full flex-col p-6 md:p-7 ${fieldTones[item.tone] ?? ''}`}
        variants={wipe}
        custom={index}
      >
        <h4 className="display text-[2.1rem] leading-[0.98]">{item.title}</h4>
        <p className="mt-3 text-[1.05rem] font-semibold leading-snug">{item.summary}</p>
        <ul className="mt-4 space-y-2">
          {item.points.map((point) => (
            <li key={point} className={`relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 ${dark ? 'before:bg-caption' : 'before:bg-red'}`}>
              {point}
            </li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Built with">
          {item.tech.map((tech) => (
            <li key={tech} className={`tag ${dark ? '!border-paper/70 !text-paper' : ''}`}>{tech}</li>
          ))}
        </ul>
      </motion.article>
    </motion.div>
  );
}

function FieldMissions() {
  return (
    <div className="mt-20 md:mt-28">
      <h3 className="display text-[clamp(2.5rem,6vw,4.5rem)]">{fieldMissions.title}</h3>
      <p className="lead mt-3 max-w-2xl text-ink/75">{fieldMissions.subtitle}</p>

      {fieldMissions.groups.map((group) => (
        <div key={group.org} className="mt-10">
          <p className="narrow flex flex-wrap items-baseline gap-x-3 border-b-[3px] border-ink pb-2 text-lg font-bold">
            <span className="text-2xl">{group.org}</span>
            <span className="text-red-deep">{group.role}</span>
            <span className="text-ink/60">{group.when}</span>
          </p>
          <div className={`mt-6 grid gap-6 ${group.items.length > 1 ? 'lg:grid-cols-2' : ''}`}>
            {group.items.map((item, index) => (
              <FieldMission key={item.title} item={item} index={index} />
            ))}
          </div>
          {group.also && <p className="mt-5 font-semibold italic text-ink/75">{group.also}</p>}
        </div>
      ))}
    </div>
  );
}

export default function Missions() {
  // Keep the last project so the brief stays visible while the modal animates out.
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const openBrief = (project) => {
    setSelected(project);
    setIsOpen(true);
  };

  return (
    <section id="projects" className="section page-paper">
      <SpiderCameo />
      <div className="container-x">
        <SectionHeader
          title="Mission files"
          subtitle="Things I’ve built on my own. Some are live, some are still in the lab, and none of them became Ultron."
        />

        <div className="missions-grid">
          {projects.map((project, index) => (
            <MissionPanel key={project.id} project={project} large={index < 2} index={index} onOpen={openBrief} />
          ))}
        </div>

        <FieldMissions />
      </div>

      <Modal open={isOpen} onClose={() => setIsOpen(false)} label={selected ? `${selected.title} brief` : ''}>
        {selected && <Brief project={selected} />}
      </Modal>
    </section>
  );
}
