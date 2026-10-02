import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/**
 * Theme switch button.
 * `overlay` renders the light-on-dark variant used when the navbar sits
 * on top of the always-dark hero section.
 */
export function ThemeToggle({ className = '', overlay = false }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const tone = overlay
    ? 'border-white/15 bg-white/5 text-white/70 hover:border-white/35 hover:text-white'
    : 'border-canvas-border bg-canvas-surface text-content-secondary hover:border-brand-iris/50 hover:text-content-primary hover:bg-canvas-elevated';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all active:scale-95 ${tone} ${className}`}
    >
      {isDark ? (
        <Sun size={16} className="text-amber-400 transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon size={16} className="text-brand-iris transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
}
