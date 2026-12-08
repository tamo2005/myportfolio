/**
 * sections/Lab.jsx
 *
 * "The lab": the GitHub section, styled as a Stark-tech display in
 * arc-reactor blue. J.A.R.V.I.S. types a status report from live GitHub data,
 * then the six most recently updated repositories are listed.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useGithub } from '../hooks/useGithub.js';
import { site } from '../config/site.js';
import { timeAgo } from '../lib/format.js';

const LANGUAGE_COLORS = {
  Python: '#5ad8ff',
  JavaScript: '#ffd23f',
  TypeScript: '#2f6bff',
  Java: '#ff7a1a',
  HTML: '#ec1d24',
  CSS: '#9146ff',
};

/** The status report, written from whatever GitHub returned. */
function reportLines({ status, user, repos, languages }) {
  const command = `> jarvis scan github.com/${site.githubUser}`;
  if (status === 'loading') return [command, 'Scanning…'];
  if (status === 'error') {
    return [command, "GitHub isn't answering right now, probably a rate limit.", `Open the profile directly: github.com/${site.githubUser}`];
  }
  const top = Object.entries(languages ?? {}).sort((a, b) => b[1] - a[1])[0];
  const latest = repos[0];
  return [
    command,
    'Scanning… done.',
    `${user.publicRepos} public repositories.${top ? ` Most used language: ${top[0]}.` : ''}`,
    latest ? `Latest push: ${latest.name}, ${timeAgo(latest.pushedAt)}.` : 'No pushes yet.',
    `Showing the ${repos.length} most recent below, sir.`,
  ];
}

/** Types the lines out once they scroll into view. */
function Terminal({ lines }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const text = lines.join('\n');
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const timer = setInterval(() => {
      setTyped((count) => {
        if (count >= text.length) {
          clearInterval(timer);
          return count;
        }
        return count + 2;
      });
    }, 16);
    return () => clearInterval(timer);
  }, [inView, reduce, text]);

  const visible = reduce ? text : text.slice(0, typed);
  return (
    <div ref={ref} className="hud overflow-hidden p-5 font-mono text-[0.92rem] leading-relaxed md:p-7">
      {inView && <div className="scanline" aria-hidden="true" />}
      <p className="sr-only">{text}</p>
      <pre aria-hidden="true" className="min-h-[8.5rem] whitespace-pre-wrap text-arc">
        {visible}
        <span className="cursor-blink">▌</span>
      </pre>
    </div>
  );
}

function RepoRow({ repo, index }) {
  return (
    <motion.li
      className="hud group flex flex-col gap-3 p-5 transition-colors hover:bg-arc/5"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
    >
      <div className="flex items-start justify-between gap-3">
        <a href={repo.url} target="_blank" rel="noreferrer" className="break-all font-mono text-lg font-bold text-arc hover:underline">
          {repo.name}
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-paper/80 hover:text-paper">
            <Icon name="external" size={15} />
            Live
          </a>
        )}
      </div>
      <p className="text-paper/75">{repo.description || 'No description yet. Classified, probably.'}</p>
      <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-paper/60">
        {repo.language && (
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rotate-45" style={{ background: LANGUAGE_COLORS[repo.language] ?? '#ffffff' }} />
            {repo.language}
          </span>
        )}
        <span>Updated {timeAgo(repo.pushedAt)}</span>
      </p>
    </motion.li>
  );
}

export default function Lab() {
  const github = useGithub(site.githubUser);
  const lines = useMemo(() => reportLines(github), [github]);

  return (
    <section id="github" className="section bg-ink">
      <div className="container-x">
        <SectionHeader title="The lab" subtitle="Live from my GitHub. J.A.R.V.I.S. pulls it fresh every time you open the page." />

        <Terminal key={github.status} lines={lines} />

        {github.status === 'ready' && (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {github.repos.map((repo, index) => (
              <RepoRow key={repo.id} repo={repo} index={index} />
            ))}
          </ul>
        )}

        <a href={site.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost mt-10">
          <Icon name="github" size={18} />
          Open my GitHub
        </a>
      </div>
    </section>
  );
}
