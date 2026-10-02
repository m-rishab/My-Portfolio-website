import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export function CountUp({
  to,
  suffix = '',
  prefix = '',
  duration = 1400,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    let animId;

    const tick = (now) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      // Out-cubic easing
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * to));

      if (progress < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        setVal(to);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
