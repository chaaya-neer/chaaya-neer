'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#suite', label: 'The Room' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#attractions', label: 'Bhimtal Spots' },
  { href: '#reserve', label: 'Trip Calc' },
] as const;

const FOCUS_RING_TIGHT =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';
const FOCUS_RING_LOOSE =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

// Tailwind's `md` breakpoint: the desktop nav takes over from here.
const DESKTOP_QUERY = '(min-width: 48rem)';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: Escape closes it and returns focus to the toggle,
  // and widening the window to the desktop layout closes it.
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleViewportChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleViewportChange);
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-oak-deep/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-300 mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className={`font-display text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 rounded-sm ${FOCUS_RING_LOOSE}`}
        >
          Chaaya Neer
        </a>

        {/* Zone 2: 4 single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`py-1 whitespace-nowrap shrink-0 hover:text-gold border-b-2 border-transparent hover:border-gold transition-colors duration-150 ${FOCUS_RING_LOOSE}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reserve"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold tracking-wide text-oak-deep bg-gold rounded-lg hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 ${FOCUS_RING_TIGHT}`}
          >
            Lock Your Dates
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer ${FOCUS_RING_TIGHT}`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-white/10 bg-oak-deep px-5 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={`py-3 text-sm font-semibold text-white/90 hover:text-gold border-b border-white/10 last:border-b-0 whitespace-nowrap transition-colors duration-150 ${FOCUS_RING_TIGHT}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={closeMobileMenu}
              className={`mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-bold text-oak-deep bg-gold rounded-lg hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap ${FOCUS_RING_TIGHT}`}
            >
              Lock Your Dates
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
