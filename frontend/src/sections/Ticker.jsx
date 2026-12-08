/**
 * sections/Ticker.jsx
 * Two crossing bands, red and white, scrolling in opposite directions like
 * comic-book caution tape. Hover a band to pause it.
 */
import { ticker } from '../content/profile.js';

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" className="mx-6 shrink-0" aria-hidden="true">
      <path d="M12 1.5 14.9 9h7.6l-6.1 4.6 2.3 7.4L12 16.4 5.3 21l2.3-7.4L1.5 9h7.6Z" fill="currentColor" />
    </svg>
  );
}

function Band({ items, className, speed, reverse }) {
  const track = (hidden) => (
    <div
      className={`band-track ${reverse ? 'band-track--reverse' : ''}`}
      style={{ '--speed': speed }}
      aria-hidden={hidden || undefined}
    >
      {items.map((item) => (
        <span key={item} className="display flex items-center whitespace-nowrap text-[clamp(1.6rem,3.2vw,2.6rem)]">
          {item}
          <Star />
        </span>
      ))}
    </div>
  );
  // The track is drawn twice so the loop is seamless.
  return (
    <div className={`band py-3 ${className}`} aria-hidden="true">
      {track(false)}
      {track(true)}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="relative overflow-hidden bg-ink py-16">
      <p className="sr-only">Highlights: {ticker.highlights.join(', ')}.</p>
      <Band items={ticker.highlights} className="relative z-10 -mx-4 -rotate-2 bg-red text-paper" speed="48s" />
      <Band items={ticker.stack} className="-mx-4 -mt-5 rotate-[1.5deg] bg-paper text-ink" speed="42s" reverse />
    </div>
  );
}
