/**
 * components/heroes/HeroArt.jsx
 *
 * Original, comic-style drawings for the hero cameos: an armoured flyer, a
 * caped hammer-thrower, a wall-crawler on a web and a star shield. They're
 * simple shapes drawn for this site (no studio artwork), outlined in black to
 * match the comic panels.
 */
import { useId } from 'react';

/** SVG ids must be unique on the page, and useId's colons aren't valid in url(#…). */
function useSvgId(prefix) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function IronArt({ className = '' }) {
  const flame = useSvgId('flame');
  const glow = useSvgId('glow');
  return (
    <svg viewBox="0 0 260 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={flame} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.25" stopColor="#fff3a8" />
          <stop offset="0.6" stopColor="#ff9a1f" />
          <stop offset="1" stopColor="#ff4d00" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#bff4ff" />
          <stop offset="1" stopColor="#5ad8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="hero-flame">
        <path d="M50 41 C 34 36, 14 42, 0 46 C 14 50, 34 54, 50 50 Z" fill={`url(#${flame})`} />
        <path d="M50 51 C 34 48, 16 54, 4 58 C 16 61, 34 64, 50 60 Z" fill={`url(#${flame})`} />
      </g>
      <g stroke="#111" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M50 50 L62 49 L84 49 L118 50 L118 60 L84 61 L62 61 L50 60 Z" fill="#a50f1a" />
        <path d="M62 49 L84 49 L84 61 L62 61 Z" fill="#d99a06" />
        <path d="M48 40 L60 39 L84 39 L120 40 L120 51 L84 51 L60 51 L48 50 Z" fill="#c8102e" />
        <path d="M60 39 L84 39 L84 51 L60 51 Z" fill="#f2b705" />
        <path d="M116 38 L148 33 L180 36 L188 48 L182 62 L148 65 L116 61 Z" fill="#c8102e" />
        <path d="M120 44 H138 M120 50 H138 M120 56 H138" stroke="#f2b705" strokeWidth="3" />
        <path d="M176 52 L182 60 L134 76 L127 70 Z" fill="#c8102e" />
        <path d="M150 64 L155 69 L134 76 L129 71 Z" fill="#f2b705" />
        <ellipse cx="200" cy="47" rx="15" ry="13" fill="#c8102e" />
        <path d="M201 35 C 213 35, 219 43, 217 51 C 215 58, 209 61, 202 61 L 198 52 Z" fill="#f2b705" />
      </g>
      <path d="M205 44 L214 43" stroke="#e8fdff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="168" cy="47" r="9" fill={`url(#${glow})`} />
      <circle cx="168" cy="47" r="3.6" fill="#ffffff" stroke="#111" strokeWidth="1.4" />
      <circle cx="125" cy="74" r="10" fill={`url(#${glow})`} />
    </svg>
  );
}

export function ThorArt({ className = '' }) {
  return (
    <svg viewBox="0 0 280 120" className={className} aria-hidden="true">
      <g stroke="#111" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <path className="hero-cape" d="M152 44 C 112 30, 66 22, 8 34 C 34 44, 26 58, 2 76 C 52 78, 104 76, 150 64 Z" fill="#b3121c" />
        <path d="M120 46 C 92 44, 62 46, 34 54 M128 56 C 98 60, 70 64, 40 70" stroke="#7a0b12" strokeWidth="2" fill="none" />
        <path d="M124 54 L84 56 L58 60 L58 68 L86 66 L124 66 Z" fill="#2b2f3a" />
        <path d="M58 60 L46 58 L42 66 L58 68 Z" fill="#5b4636" />
        <path d="M120 44 L170 38 L176 50 L170 64 L120 66 Z" fill="#323846" />
        <path d="M168 42 L214 38 L216 48 L170 54 Z" fill="#323846" />
        <path d="M196 39 L214 38 L216 48 L198 50 Z" fill="#b7c0cc" />
        <rect x="214" y="40" width="22" height="7" rx="2" fill="#6b4226" />
        <path d="M236 28 H262 L265 31 V55 L262 58 H236 L233 55 V31 Z" fill="#aab3bf" />
        <path d="M236 28 V58 M262 28 V58" stroke="#5b6370" strokeWidth="3" />
        <ellipse cx="184" cy="34" rx="10" ry="10" fill="#f1c27d" />
        <path d="M192 26 C 178 20, 162 24, 150 36 C 164 32, 172 34, 178 42 C 180 34, 186 30, 192 26 Z" fill="#f5c542" />
      </g>
      <g fill="#d5dce5" stroke="#111" strokeWidth="1.6">
        <circle cx="140" cy="48" r="4" />
        <circle cx="152" cy="47" r="4" />
        <circle cx="140" cy="59" r="4" />
        <circle cx="152" cy="58" r="4" />
      </g>
      <g className="hero-bolts" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M250 26 L244 14 L252 12 L246 0 M266 40 L278 34 L274 44 L280 42 M252 60 L246 72 L256 74 L250 88" stroke="#0b3a66" strokeWidth="5" />
        <path d="M250 26 L244 14 L252 12 L246 0 M266 40 L278 34 L274 44 L280 42 M252 60 L246 72 L256 74 L250 88" stroke="#9fe8ff" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/**
 * The wall-crawler. pose="hang" hangs upside down from a web at the top.
 * pose="swing" flips him upright with his hands up, for swinging on a web
 * that the parent draws.
 */
export function SpiderArt({ pose = 'hang', webColor = '#f2f2f2', className = '' }) {
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden="true" style={pose === 'swing' ? { transform: 'scaleY(-1)' } : undefined}>
      {pose === 'hang' && <path d="M60 0 V44" stroke={webColor} strokeWidth="2" />}
      <g stroke="#111" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M48 40 L58 40 L60 100 L44 100 Z" fill="#1d4ed8" />
        <path d="M62 40 L72 40 L76 100 L60 100 Z" fill="#1d4ed8" />
        <path d="M47 38 L59 38 L59 56 L46 58 Z" fill="#d61f2c" />
        <path d="M61 38 L73 38 L74 58 L61 56 Z" fill="#d61f2c" />
        <path d="M42 98 L78 98 L82 150 L38 150 Z" fill="#1d4ed8" />
        <path d="M50 98 L70 98 L74 150 L46 150 Z" fill="#d61f2c" />
        <path d="M40 140 L48 146 L40 196 L31 194 Z" fill="#d61f2c" />
        <path d="M80 140 L72 146 L80 196 L89 194 Z" fill="#d61f2c" />
        <path d="M38 150 L46 152 L42 172 L34 170 Z M82 150 L74 152 L78 172 L86 170 Z" fill="#1d4ed8" />
        <circle cx="35" cy="199" r="5.5" fill="#d61f2c" />
        <circle cx="85" cy="199" r="5.5" fill="#d61f2c" />
        <ellipse cx="60" cy="172" rx="18" ry="21" fill="#d61f2c" />
      </g>
      <g stroke="#111" strokeWidth="0.9" fill="none" opacity="0.8">
        <path d="M60 151 V193 M42 172 H78 M47 157 L73 187 M73 157 L47 187" />
        <ellipse cx="60" cy="172" rx="9" ry="10.5" />
      </g>
      <g stroke="#111" strokeWidth="1.6" fill="#111">
        <ellipse cx="60" cy="124" rx="3" ry="5" />
        <path d="M57 120 L50 114 M63 120 L70 114 M57 124 L49 124 M63 124 L71 124 M57 128 L50 134 M63 128 L70 134" fill="none" />
      </g>
      <g fill="#fff" stroke="#111" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M44 178 C 46 186, 54 188, 57 182 C 55 176, 48 174, 44 178 Z" />
        <path d="M76 178 C 74 186, 66 188, 63 182 C 65 176, 72 174, 76 178 Z" />
      </g>
    </svg>
  );
}

export function ShieldArt({ className = '' }) {
  const shine = useSvgId('shine');
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={shine} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="47" fill="#c8102e" stroke="#111" strokeWidth="3" />
      <circle cx="50" cy="50" r="37" fill="#f4f4f4" stroke="#111" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="28" fill="#c8102e" stroke="#111" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="19" fill="#1d3fa3" stroke="#111" strokeWidth="1.5" />
      <path
        d="M50 32.5 L54.1 44.6 L66.6 44.6 L56.5 52.1 L60.3 64.2 L50 56.8 L39.7 64.2 L43.5 52.1 L33.4 44.6 L45.9 44.6 Z"
        fill="#f4f4f4"
        stroke="#111"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="47" fill={`url(#${shine})`} />
    </svg>
  );
}

/** A small burst of lightning bolts, used for clicks and Thor's entrance. */
export function BoltBurst({ className = '' }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 -6 L10 -20 L4 -22 L12 -40 M-6 4 L-20 8 L-18 2 L-38 10 M6 6 L18 18 L12 20 L26 34 M-4 -8 L-14 -18 L-8 -20 L-22 -32" stroke="#0b3a66" strokeWidth="6" />
        <path d="M4 -6 L10 -20 L4 -22 L12 -40 M-6 4 L-20 8 L-18 2 L-38 10 M6 6 L18 18 L12 20 L26 34 M-4 -8 L-14 -18 L-8 -20 L-22 -32" stroke="#9fe8ff" strokeWidth="3" />
        <path d="M4 -6 L10 -20 L4 -22 L12 -40 M-6 4 L-20 8 L-18 2 L-38 10 M6 6 L18 18 L12 20 L26 34 M-4 -8 L-14 -18 L-8 -20 L-22 -32" stroke="#fff" strokeWidth="1" />
      </g>
      <circle r="7" fill="#fff" opacity="0.9" />
    </svg>
  );
}
