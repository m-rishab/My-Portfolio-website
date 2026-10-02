// Plain JS magnetic hover helper (no external animation library needed)
// Smoothly pulls the element toward the cursor and resets on leave using CSS transforms and rAF.

export function magnetic(el, opts = {}) {
  if (!el) return () => {};

  const strength = opts.strength ?? 0.25;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;
  let isHovered = false;

  const animate = () => {
    // Smooth lerp easing
    currentX += (targetX - currentX) * 0.15;
    currentY += (targetY - currentY) * 0.15;

    el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

    // Keep running until resting close to target
    if (isHovered || Math.abs(currentX) > 0.05 || Math.abs(currentY) > 0.05) {
      rafId = requestAnimationFrame(animate);
    } else {
      el.style.transform = '';
      rafId = null;
    }
  };

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    targetX = dx * strength;
    targetY = dy * strength;
    isHovered = true;
    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const onLeave = () => {
    isHovered = false;
    targetX = 0;
    targetY = 0;
  };

  el.addEventListener('pointermove', onMove, { passive: true });
  el.addEventListener('pointerleave', onLeave);

  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
    if (rafId) cancelAnimationFrame(rafId);
    el.style.transform = '';
  };
}
