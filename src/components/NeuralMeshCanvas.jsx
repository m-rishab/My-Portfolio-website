import { useEffect, useRef, useState } from 'react';

// Modern node colors for neural network mesh
const NODE_COLORS = [
  { r: 47, g: 92, b: 232 },   // Iris blue
  { r: 124, g: 90, b: 240 },  // Violet
  { r: 56, g: 189, b: 248 },  // Sky
  { r: 52, g: 211, b: 153 },  // Emerald
];

export default function NeuralMeshCanvas() {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  // Pause canvas when offscreen via IntersectionObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Detect reduced motion or low-power device
    const reduceMotion =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('reduced-motion');
    const isLowPower =
      (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches);

    // If reduced motion is requested, do not run rAF
    if (reduceMotion) return;

    let animId;
    let particles = [];
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 160,
      isActive: false,
    };

    function getParticleCount() {
      const area = width * height;
      if (isLowPower) {
        return Math.min(24, Math.max(12, Math.floor(area / 32000)));
      }
      return Math.min(55, Math.max(25, Math.floor(area / 20000)));
    }

    function initParticles() {
      const count = getParticleCount();
      particles = [];

      for (let i = 0; i < count; i++) {
        const color = NODE_COLORS[Math.floor(Math.random() * NODE_COLORS.length)];
        const isCore = Math.random() < 0.2;

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isCore ? 0.25 : 0.4),
          vy: (Math.random() - 0.5) * (isCore ? 0.25 : 0.4),
          baseRadius: isCore ? Math.random() * 1.5 + 2.0 : Math.random() * 1.0 + 1.0,
          color,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.02,
          isCore,
        });
      }
    }

    function resize() {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initParticles();
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.isActive = true;
    };

    const handleMouseLeave = () => {
      mouse.isActive = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize, { passive: true });

    let isTabVisible = !document.hidden;
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const maxDistance = isLowPower ? 110 : 140;

    function render() {
      // Pause completely if tab hidden or canvas offscreen
      if (!isTabVisible || !isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const numParticles = particles.length;

      // Particle-to-Particle Synaptic Connections
      for (let i = 0; i < numParticles; i++) {
        const p1 = particles[i];

        for (let j = i + 1; j < numParticles; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.18;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            grad.addColorStop(0, `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${alpha})`);
            grad.addColorStop(1, `rgba(${p2.color.r}, ${p2.color.g}, ${p2.color.b}, ${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = p1.isCore || p2.isCore ? 0.9 : 0.6;
            ctx.stroke();
          }
        }

        // Particle-to-Mouse Connections
        if (mouse.isActive) {
          const mdx = p1.x - mouse.x;
          const mdy = p1.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mdist < mouse.radius) {
            const mouseAlpha = (1 - mdist / mouse.radius) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${p1.color.r}, ${p1.color.g}, ${p1.color.b}, ${mouseAlpha})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();

            p1.x -= (mdx / mdist) * 0.25;
            p1.y -= (mdy / mdist) * 0.25;
          }
        }
      }

      // Draw and update Nodes
      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        p.pulse += p.pulseSpeed;
        const currentRadius = p.baseRadius + Math.sin(p.pulse) * 0.3;

        if (p.isCore) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentRadius * 2.0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0.12)`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.isCore ? 0.75 : 0.45})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    }

    resize();
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isVisible]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-60"
      aria-hidden="true"
    />
  );
}
