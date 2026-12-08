/**
 * components/ui/TiltPanel.jsx
 * A panel that tilts toward the mouse in 3D. Only on devices with a mouse,
 * and never for people who prefer reduced motion.
 */
import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useFinePointer } from '../../hooks/useMediaQuery.js';

export default function TiltPanel({ as = 'article', strength = 7, className = '', children, ...rest }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 20 });

  const onPointerMove = (event) => {
    if (!enabled || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    ry.set(px * strength);
    rx.set(-py * strength);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={enabled ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
