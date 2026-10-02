import { useEffect, useRef, useState } from 'react';
import { FileText, Command, Menu } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { openPalette } from '../lib/palette';
import { TextRoll } from './ui';
import { ThemeToggle } from './primitives/ThemeToggle';
import ResumeModal from './ResumeModal';
import MenuOverlay from './MenuOverlay';

/**
 * Tracks which section is currently in view.
 * Robust against lazy-loaded sections: re-scans whenever the DOM changes
 * or a link target is still missing.
 */
function useActiveSection(links) {
  const [active, setActive] = useState(null);
  const activeRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    let rafId = null;

    const ids = links.map((link) => link.href.slice(1));

    const measure = () => {
      ticking = false;
      const band = window.innerHeight * 0.32;
      let best = null;
      let bestDistance = Infinity;

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Section is considered active if it covers the reading band.
        if (rect.top <= band && rect.bottom >= band) {
          best = id;
          bestDistance = 0;
          return;
        }
        const distance = Math.abs(rect.top - band);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = id;
        }
      });

      if (best && best !== activeRef.current) {
        activeRef.current = best;
        setActive(best);
      }
    };

    const schedule = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(measure);
    };

    // Re-scan when lazy sections mount or the page height changes.
    const observer = new MutationObserver(schedule);

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
    };
  }, [links]);

  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // navLinks is a stable module-level constant, so the effect runs once.
  const active = useActiveSection(navLinks);
  const lastYRef = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > lastYRef.current);
      lastYRef.current = y;
    };

    const schedule = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    // The hero is always rendered on a dark surface, so the header must
    // switch to light text while it overlaps the hero.
    const heroEl = document.getElementById('about');
    let heroObserver;

    if (heroEl) {
      heroObserver = new IntersectionObserver(
        ([entry]) => setOverHero(entry.isIntersecting),
        { rootMargin: '-56px 0px 0px 0px', threshold: 0 },
      );
      heroObserver.observe(heroEl);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      heroObserver?.disconnect();
    };
  }, []);

  // Over the dark hero we use light-on-dark; past it we follow the active theme.
  const overHeroText = {
    link: 'text-white/60 hover:text-white',
    linkActive: 'text-white',
    icon: 'border-white/15 text-white/60 hover:border-white/35 hover:text-white',
    menu: 'text-white hover:bg-white/10',
  };

  const themedText = {
    link: 'text-content-secondary hover:text-content-primary',
    linkActive: 'text-content-primary',
    icon: 'border-canvas-border text-content-secondary hover:border-brand-iris/50 hover:text-content-primary',
    menu: 'text-content-primary hover:bg-canvas-elevated',
  };

  const tone = overHero ? overHeroText : themedText;
  const accent = overHero ? '#8fabf6' : '#2f5ce8';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled && !overHero
            ? 'glass border-b py-2.5'
            : overHero
              ? 'border-b border-white/5 bg-transparent py-3.5'
              : 'bg-transparent py-4'
        }`}
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
          aria-label="Primary"
        >
          <a
            href="#about"
            className="group flex items-center gap-3"
            aria-label="Rishabh Mishra — back to top"
          >
            <span className="iris-gradient flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
              R
            </span>
            <span
              className={`hidden font-display text-sm font-semibold tracking-tight sm:block ${
                overHero ? 'text-white' : 'text-content-primary'
              }`}
            >
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative block rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                      isActive ? tone.linkActive : tone.link
                    }`}
                  >
                    <TextRoll label={link.label} accent={accent} />
                    <span
                      className={`absolute inset-x-3 bottom-1 h-px origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      style={{ background: accent }}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              className={`hidden items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors md:inline-flex ${tone.icon}`}
              aria-label="Open command palette (Command K)"
            >
              <Command size={13} />
              <span className="hidden font-mono text-[10px] uppercase tracking-widest sm:inline">
                ⌘K
              </span>
            </button>

            <ThemeToggle overlay={overHero} />

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="shine-sweep iris-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-transform active:scale-95"
            >
              <FileText size={14} />
              <span className="hidden sm:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`rounded-xl p-2 transition-colors lg:hidden ${tone.menu}`}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
