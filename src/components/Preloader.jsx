import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('portfolio-preloaded');
    }
    return true;
  });
  const [progress, setProgress] = useState(0);
  const startRef = useRef(null);
  const { reduceMotion } = useTheme();

  useEffect(() => {
    // If already visited this session, complete immediately
    if (sessionStorage.getItem('portfolio-preloaded')) {
      setVisible(false);
      onComplete();
      return;
    }

    if (reduceMotion) {
      sessionStorage.setItem('portfolio-preloaded', 'true');
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 50);
      return () => clearTimeout(t);
    }

    startRef.current = performance.now();
    // Run under 1s: 650ms animation + 150ms exit
    const DURATION = 650;
    let raf;
    const tick = (now) => {
      const elapsed = now - startRef.current;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('portfolio-preloaded', 'true');
        setTimeout(() => {
          setVisible(false);
        }, 150);
        setTimeout(() => onComplete(), 150);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col justify-between bg-charcoal transition-transform duration-[600ms] ease-[cubic-bezier(.76,0,.24,1)] ${
        progress >= 100 ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden={progress >= 100}
    >
      <p className="p-6 sm:p-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-dark">
        {profile.name} — Portfolio
      </p>
      <p
        className="px-6 sm:px-8 pb-6 sm:pb-8 text-right font-display font-extrabold preloader-counter text-[clamp(3.5rem,12vw,9rem)] leading-none"
      >
        {progress}
        <span className="text-[0.35em] align-baseline">%</span>
      </p>
    </div>
  );
}
