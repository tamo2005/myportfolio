/**
 * components/layout/MusicToggle.jsx
 *
 * The speaker button in the bottom-left corner for the background theme
 * (see lib/themeMusic.js). Music is on by default, but browsers only allow
 * sound after the visitor interacts with the page, so it starts on the first
 * click, tap or key press. Muting is remembered for the next visit, and the
 * music pauses while the tab is in the background.
 */
import { useEffect, useRef, useState } from 'react';
import { useToast } from '../../hooks/useToast.js';
import { musicSupported, pauseMusic, startMusic } from '../../lib/themeMusic.js';

const PREF_KEY = 'tr:music';
const HINT_KEY = 'tr:music-hint';

function readPref() {
  try {
    return localStorage.getItem(PREF_KEY) !== 'off';
  } catch {
    return true;
  }
}

function savePref(on) {
  try {
    localStorage.setItem(PREF_KEY, on ? 'on' : 'off');
  } catch {
    // storage can be blocked in private mode; the choice just won't be remembered
  }
}

export default function MusicToggle() {
  const [wanted, setWanted] = useState(readPref); // the visitor's choice
  const [playing, setPlaying] = useState(false);
  const toast = useToast();
  const hinted = useRef(false);

  // Start on the first interaction anywhere on the page. This button handles its own clicks.
  useEffect(() => {
    if (!wanted || playing || !musicSupported()) return undefined;
    const kick = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-music-toggle]')) return;
      startMusic().then((ok) => ok && setPlaying(true));
    };
    const events = ['pointerup', 'keydown', 'touchend'];
    events.forEach((name) => window.addEventListener(name, kick, true));
    return () => events.forEach((name) => window.removeEventListener(name, kick, true));
  }, [wanted, playing]);

  // Tell people once per visit where the mute button is.
  useEffect(() => {
    if (!playing || hinted.current) return;
    hinted.current = true;
    try {
      if (sessionStorage.getItem(HINT_KEY)) return;
      sessionStorage.setItem(HINT_KEY, '1');
    } catch {
      // fine, the hint may show again
    }
    toast({
      text: 'Theme music on.',
      note: 'An original score, written for this site. Tap the speaker to mute it.',
      duration: 4500,
    });
  }, [playing, toast]);

  // Go quiet while the tab is hidden, pick up again when it's back.
  useEffect(() => {
    if (!playing) return undefined;
    const onVisibility = () => (document.hidden ? pauseMusic() : startMusic());
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [playing]);

  if (!musicSupported()) return null;

  const toggle = () => {
    if (playing) {
      pauseMusic();
      setPlaying(false);
      setWanted(false);
      savePref(false);
    } else {
      setWanted(true);
      savePref(true);
      startMusic().then((ok) => setPlaying(ok));
    }
  };

  return (
    <button
      type="button"
      data-music-toggle
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Mute the theme music' : 'Play the theme music'}
      title={playing ? 'Mute music' : 'Play music'}
      className={`music-toggle fixed bottom-4 left-4 z-40 ${playing ? 'is-playing' : ''}`}
    >
      <span className="music-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      {!playing && <span className="music-slash" aria-hidden="true" />}
    </button>
  );
}
