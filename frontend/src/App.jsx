/**
 * App.jsx
 *
 * Puts the page together, in order: the intro title sequence (once per tab),
 * the navigation, every section, the footer and the post-credits scene, plus
 * the layers that sit on top of everything (flying heroes, click lightning,
 * the theme-music button).
 * Section content lives in src/content; section layout lives in src/sections.
 */
import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';

import ToastProvider from './components/ui/ToastProvider.jsx';
import IntroSequence from './components/intro/IntroSequence.jsx';
import Navbar from './components/layout/Navbar.jsx';
import ScrollProgress from './components/layout/ScrollProgress.jsx';
import BackToTop from './components/layout/BackToTop.jsx';
import MusicToggle from './components/layout/MusicToggle.jsx';
import EasterEggs from './components/layout/EasterEggs.jsx';
import Footer from './components/layout/Footer.jsx';
import Cameos from './components/heroes/Cameos.jsx';
import ClickLightning from './components/heroes/ClickLightning.jsx';

import Hero from './sections/Hero.jsx';
import Ticker from './sections/Ticker.jsx';
import Briefing from './sections/Briefing.jsx';
import Origin from './sections/Origin.jsx';
import Stones from './sections/Stones.jsx';
import Jarvis from './sections/Jarvis.jsx';
import Missions from './sections/Missions.jsx';
import Phases from './sections/Phases.jsx';
import Receipts from './sections/Receipts.jsx';
import Lab from './sections/Lab.jsx';
import Assemble from './sections/Assemble.jsx';
import PostCredits from './sections/PostCredits.jsx';

import { lockScroll, prefersReducedMotion, scrollToId, startSmoothScroll } from './lib/smoothScroll.js';

const INTRO_SEEN_KEY = 'tr:intro-seen';

/** Skip the intro if it already played in this tab or the visitor prefers reduced motion. */
function introAlreadySeen() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === '1' || prefersReducedMotion();
  } catch {
    return true;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState(introAlreadySeen);
  // 'morph': the intro logo flies into the hero. 'stamp': the hero title stamps in.
  const [entrance, setEntrance] = useState(() => (introAlreadySeen() ? 'stamp' : 'morph'));

  // Hold the page still at the top while the intro plays.
  useEffect(() => {
    if (introDone) {
      startSmoothScroll();
      return undefined;
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    return lockScroll();
  }, [introDone]);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // private mode can block storage; the intro will just play again next time
    }
    setIntroDone(true);
  }, []);

  const replayIntro = useCallback(() => {
    scrollToId('top', { immediate: true });
    setEntrance('morph');
    setIntroDone(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <a href="#main" className="skip-link">Skip to content</a>

        {!introDone && <IntroSequence onDone={finishIntro} />}

        <ScrollProgress />
        <Navbar ready={introDone} />

        <main id="main">
          <Hero ready={introDone} entrance={entrance} />
          <Ticker />
          <Briefing />
          <Origin />
          <Stones />
          <Jarvis />
          <Missions />
          <Phases />
          <Receipts />
          <Lab />
          <Assemble />
        </main>

        <Footer />
        <PostCredits onReplayIntro={replayIntro} />

        <BackToTop />
        <MusicToggle />
        <EasterEggs />
        {/* Flying heroes, comic sound effects, portals and the hammer's lightning */}
        <Cameos ready={introDone} />
        <ClickLightning />
        <div className="grain" aria-hidden="true" />
      </ToastProvider>
    </MotionConfig>
  );
}
