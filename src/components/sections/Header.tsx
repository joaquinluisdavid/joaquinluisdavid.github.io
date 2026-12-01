import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { pageSections, sectionIds } from '../../data/sections';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { Theme } from '../../hooks/useTheme';
import { Container } from '../ui/Container';
import { Mark } from '../ui/Mark';
import { ThemeToggle } from '../ui/ThemeToggle';

interface HeaderProps {
  name: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ name, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();

    const closeAndRefocus = () => {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAndRefocus();
    };
    const desktop = typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 768px)') : null;
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktop?.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop?.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const elevated = scrolled || menuOpen;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        elevated ? 'border-rule bg-paper/80 backdrop-blur-md backdrop-saturate-150' : 'border-transparent bg-paper'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label={`${name}, back to top`} className="group inline-flex min-h-11 items-center gap-2.5">
          <Mark className="h-7 w-7 transition-transform duration-500 ease-out-expo group-hover:rotate-90" />
          <span className="text-[0.95rem] font-medium tracking-tight">{name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center">
              {pageSections.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative inline-flex min-h-11 items-center px-3 text-sm transition-colors ${
                        isActive ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {section.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-2 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-sunken"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-rule bg-paper md:hidden">
          <Container className="pb-8 pt-2">
            <ul>
              {pageSections.map((section, index) => (
                <li key={section.id} className="border-b border-rule">
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === section.id ? 'location' : undefined}
                    className="flex min-h-14 items-baseline gap-4 py-3"
                  >
                    <span className="text-display-md">{section.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
