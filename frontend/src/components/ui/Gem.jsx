/**
 * components/ui/Gem.jsx
 * A glowing, faceted Infinity-Stone-style gem, drawn in SVG.
 * Two gems with the same layoutId fly between each other's positions.
 */
import { useId } from 'react';
import { motion } from 'motion/react';

export default function Gem({ color, size = 64, layoutId, className = '' }) {
  const id = `gem${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <motion.span
      layoutId={layoutId}
      className={`gem ${className}`}
      style={{ '--stone': color, width: size, height: size }}
      transition={{ layout: { type: 'spring', stiffness: 170, damping: 20 } }}
    >
      <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id={`${id}-fill`} cx="38%" cy="30%" r="80%">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.3" stopColor={color} />
            <stop offset="1" stopColor={color} />
          </radialGradient>
        </defs>
        <polygon points="32,2 57,17 57,47 32,62 7,47 7,17" fill={`url(#${id}-fill)`} />
        {/* darker lower facets */}
        <polygon points="7,47 32,36 57,47 32,62" fill="#000" opacity="0.28" />
        <polygon points="7,17 20,25 20,40 7,47" fill="#000" opacity="0.14" />
        {/* bright top facet */}
        <polygon points="32,2 44,20 32,26 20,20" fill="#fff" opacity="0.35" />
        <path
          d="M7 17 20 20 32 2 M57 17 44 20 32 2 M20 20 32 26 44 20 M20 20 20 40 32 36 44 40 44 20 M32 26 32 36 M7 47 20 40 M57 47 44 40 M32 36 32 62"
          stroke="#fff"
          strokeOpacity="0.4"
          strokeWidth="0.9"
          fill="none"
        />
        <ellipse cx="25" cy="13" rx="5" ry="2.2" fill="#fff" opacity="0.8" transform="rotate(-30 25 13)" />
      </svg>
    </motion.span>
  );
}
