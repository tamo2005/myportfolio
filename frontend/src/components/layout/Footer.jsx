/**
 * components/layout/Footer.jsx
 * Links, the secret-word hint (tappable on phones), the fan disclaimer and a
 * nudge to stay for the post-credits scene.
 */
import Wordmark from '../ui/Wordmark.jsx';
import { sections, site } from '../../config/site.js';
import { secretWords } from '../../content/jokes.js';
import { scrollToId } from '../../lib/smoothScroll.js';
import { SECRET_EVENT } from './EasterEggs.jsx';

// Padding gives each link a thumb-sized tap area (about 35px tall) without changing the look.
const linkClass = 'inline-block min-w-12 py-2 font-semibold text-paper/75 transition-colors hover:text-paper';

export default function Footer() {
  const year = new Date().getFullYear();
  const trigger = (word) => window.dispatchEvent(new CustomEvent(SECRET_EVENT, { detail: word }));

  return (
    <footer className="border-t-[3px] border-red bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <Wordmark size="sm" />
          <p className="mt-5 max-w-sm text-paper/70">
            Built in Kolkata with React, Motion and Tailwind CSS. No Infinity Stones were harmed.
          </p>
          <p className="sfx mt-6 -rotate-3 !text-3xl">Excelsior!</p>
        </div>

        <nav aria-label="Footer">
          <ul className="-my-2 grid grid-cols-2 gap-x-6">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId(s.id);
                  }}
                  className={linkClass}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.resumeUrl} download={site.resumeFileName} className={linkClass}>
                Résumé (PDF)
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-bold">Secret words</h2>
          <p className="mt-1 text-paper/70">Type one anywhere on the page, or tap it here.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {Object.keys(secretWords).map((word) => (
              <li key={word}>
                <button type="button" onClick={() => trigger(word)} className="btn btn-ghost btn-sm font-mono">
                  {word}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-paper/60 md:flex-row md:justify-between">
          <p>© {year} {site.name}.</p>
          <p className="max-w-xl md:text-right">
            A fan tribute. Not affiliated with or endorsed by Marvel or Disney. Quotes belong to their owners.
          </p>
        </div>
      </div>

      <p className="pb-10 pt-2 text-center font-semibold text-paper/75">
        Don’t leave yet. There’s a post-credits scene below.
      </p>
    </footer>
  );
}
