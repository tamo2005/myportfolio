/**
 * components/layout/Navbar.jsx
 *
 * Fixed top navigation. Hides while you scroll down and comes back when you
 * scroll up. The small wordmark only appears once the big hero title has
 * scrolled away. On small screens the links move into a full-screen red menu.
 */
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import Wordmark from '../ui/Wordmark.jsx';
import Icon from '../ui/Icon.jsx';
import { sections, site } from '../../config/site.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import { lockScroll, scrollToId } from '../../lib/smoothScroll.js';
import { openPortal } from '../../lib/cameos.js';

const sectionIds = ['top', ...sections.map((s) => s.id)];
const navLinks = sections.filter((s) => s.id !== 'contact');

function MobileMenu({ active, onNavigate, onClose }) {
  useEffect(() => {
    const unlock = lockScroll();
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlock();
    };
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      className="dots fixed inset-0 z-[60] flex flex-col bg-red text-ink"
      style={{ '--dot': 'rgb(0 0 0 / 0.12)', '--dot-size': '12px' }}
      initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2rem)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2rem)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2rem)' }}
      transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Wordmark size="sm" className="!bg-ink" />
        <button type="button" onClick={onClose} className="btn btn-ink btn-sm !px-2.5" aria-label="Close menu" autoFocus>
          <Icon name="close" />
        </button>
      </div>
      <nav aria-label="Main" className="container-x flex flex-1 flex-col justify-center">
        <ul className="space-y-1">
          {sections.map((s, i) => (
            <motion.li
              key={s.id}
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 300, damping: 26 }}
            >
              <a
                href={`#${s.id}`}
                onClick={(event) => onNavigate(event, s.id)}
                aria-current={active === s.id ? 'true' : undefined}
                className={`display block py-1 text-[clamp(2.75rem,12vw,5rem)] transition-colors hover:text-paper ${active === s.id ? 'text-paper' : ''}`}
              >
                {s.label}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
      <div className="container-x flex flex-wrap gap-x-6 gap-y-2 pb-8 font-bold">
        <a href={`mailto:${site.email}`} className="text-link">Email</a>
        <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="text-link">LinkedIn</a>
        <a href={site.links.github} target="_blank" rel="noreferrer" className="text-link">GitHub</a>
      </div>
    </motion.div>
  );
}

export default function Navbar({ ready }) {
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    setPastHero(y > window.innerHeight * 0.55);
    setHidden(y > 500 && y > previous + 2);
    if (y < previous - 2) setHidden(false);
  });

  // Section links open a sling-ring portal at the click and jump through it.
  // The back-to-top link just scrolls.
  const navigate = (event, id) => {
    event.preventDefault();
    const fromMenu = menuOpen;
    const { clientX, clientY } = event;
    setMenuOpen(false);
    // Wait a frame so the menu's scroll lock is released first.
    requestAnimationFrame(() => {
      if (id === 'top') {
        scrollToId('top');
        return;
      }
      // Keyboard "clicks" report (0, 0); open those portals mid-screen.
      const atPointer = !fromMenu && (clientX || clientY);
      openPortal(atPointer ? { x: clientX, y: clientY, target: id } : { target: id });
    });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: '-100%' }}
        animate={{ y: ready && !hidden ? '0%' : '-100%' }}
        transition={{ duration: 0.35, ease: [0.2, 0.9, 0.1, 1] }}
      >
        <div
          className={`border-b transition-colors duration-300 ${
            scrolled ? 'border-paper/10 bg-ink/85 backdrop-blur-md' : 'border-transparent'
          }`}
        >
          <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-6">
            <a
              href="#top"
              onClick={(event) => navigate(event, 'top')}
              aria-label="Tamagno Roy, back to the top"
              className={`transition-[opacity,translate] duration-300 ${
                pastHero ? 'opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              }`}
              tabIndex={pastHero ? 0 : -1}
            >
              <Wordmark size="sm" />
            </a>

            <ul className="hidden items-center gap-0.5 xl:flex">
              {navLinks.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(event) => navigate(event, s.id)}
                    aria-current={active === s.id ? 'true' : undefined}
                    className={`relative block px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
                      active === s.id ? 'text-paper' : 'text-paper/65 hover:text-paper'
                    }`}
                  >
                    {s.label}
                    {active === s.id && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-[3px] bg-red" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a href="#contact" onClick={(event) => navigate(event, 'contact')} className="btn btn-red btn-sm">
                Get in touch
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="btn btn-ghost btn-sm !px-2.5 xl:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Icon name="menu" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu active={active} onNavigate={navigate} onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}
