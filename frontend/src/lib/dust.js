/**
 * lib/dust.js
 *
 * The snap effect. Each element breaks into small particles that drift up and
 * to the right and fade, drawn on a temporary full-screen canvas. The element
 * itself fades out through the .is-dusting CSS class.
 *
 * Particle colour comes from the element's --stone CSS variable.
 */

const rand = (min, max) => min + Math.random() * (max - min);

export function disintegrate(elements, { duration = 2200 } = {}) {
  if (!elements.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return Promise.resolve();
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '80',
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const particles = [];
  for (const el of elements) {
    const box = el.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) continue;
    const color = getComputedStyle(el).getPropertyValue('--stone').trim() || '#ffffff';
    const delayStart = parseFloat(getComputedStyle(el).getPropertyValue('--delay')) * 1000 || 0;
    const count = Math.min(110, Math.round((box.width * box.height) / 45));
    for (let i = 0; i < count; i += 1) {
      const x = box.left + Math.random() * box.width;
      particles.push({
        x,
        y: box.top + Math.random() * box.height,
        vx: rand(0.4, 1.9),
        vy: rand(-1.5, -0.2),
        size: rand(0.8, 2.4),
        // particles on the left leave first, matching the CSS sweep
        delay: delayStart + ((x - box.left) / box.width) * 900 + rand(0, 200),
        life: rand(700, 1300),
        color,
      });
    }
  }

  return new Promise((resolve) => {
    const start = performance.now();
    const frame = (now) => {
      const t = now - start;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        const local = t - p.delay;
        if (local < 0) continue;
        const progress = local / p.life;
        if (progress >= 1) continue;
        const travel = local / 16;
        ctx.globalAlpha = 1 - progress;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + p.vx * travel + Math.sin(local / 90) * 2, p.y + p.vy * travel, p.size, p.size);
      }
      if (t < duration) requestAnimationFrame(frame);
      else {
        canvas.remove();
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
}
