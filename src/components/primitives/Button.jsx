import { forwardRef, useEffect, useRef } from 'react';
import { magnetic as vanillaMagnetic } from '../../lib/animex';
import { useTheme } from '../../context/ThemeContext';

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    href,
    className = '',
    magnetic = false,
    ...props
  },
  ref
) {
  const localRef = useRef(null);
  const elementRef = ref || localRef;
  const { reduceMotion } = useTheme();

  useEffect(() => {
    if (!magnetic || reduceMotion || !elementRef.current) return;
    const cleanup = vanillaMagnetic(elementRef.current, { strength: 0.22 });
    return () => cleanup?.();
  }, [magnetic, reduceMotion, elementRef]);

  const base =
    'inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 rounded-lg gap-1.5',
    md: 'text-sm sm:text-base px-5 sm:px-6 py-2.5 sm:py-3 rounded-full gap-2',
    lg: 'text-base sm:text-lg px-7 py-3.5 rounded-full gap-2.5',
  };

  const variants = {
    primary:
      'iris-gradient text-white font-semibold shadow-lg shadow-[#2f5ce8]/25 hover:shadow-glow-iris',
    secondary:
      'bg-canvas-surface border border-canvas-border text-content-primary hover:border-brand-iris/40 hover:bg-canvas-elevated',
    ghost:
      'text-content-secondary hover:text-content-primary hover:bg-canvas-surface/50 border border-transparent',
    outline:
      'border border-canvas-border text-content-primary hover:border-brand-iris/50 hover:text-brand-iris',
  };

  const cls = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a ref={elementRef} href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button ref={elementRef} type="button" className={cls} {...props}>
      {children}
    </button>
  );
});

export function Chip({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-canvas-elevated border-canvas-border text-content-secondary',
    iris: 'bg-brand-iris/10 border-brand-iris/25 text-brand-iris dark:text-[#8fabf6]',
    emerald: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400',
    violet: 'bg-brand-violet/10 border-brand-violet/25 text-brand-violet dark:text-[#b49cf8]',
    amber: 'bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  );
}
