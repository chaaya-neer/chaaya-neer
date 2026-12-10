import { HOSTS } from '../data/propertyData';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

const FOOTER_LINKS = [
  { href: '#suite', label: 'The Room' },
  { href: '#gallery', label: 'Photo Tour' },
  { href: '#attractions', label: 'Bhimtal Bucket List' },
  { href: '#reserve', label: 'Trip Calculator' },
] as const;

export function Footer() {
  return (
    <footer className="bg-oak-deep text-white py-14 lg:py-16 border-t border-white/10">
      <div className="max-w-300 mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className={`font-display text-2xl font-extrabold text-white tracking-tight rounded-sm ${FOCUS_RING}`}
            >
              Chaaya Neer
            </a>
            <p className="text-sm text-white/75 mt-3 max-w-[38ch] leading-relaxed">
              Upper Lake Road, June Estate Ridge, Bhimtal, District Nainital, Uttarakhand 263136, India.
            </p>
            <p className="text-xs font-mono tabular-nums text-gold mt-3">
              29.3461° N, 79.5519° E · 1,370 m above sea level
            </p>
          </div>

          <nav aria-labelledby="footer-jump-to" className="md:col-span-3">
            <p id="footer-jump-to" className="text-xs font-mono text-white/75 mb-3">
              Jump To
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-sm hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-xs font-mono text-white/75 mb-3">Direct Host Line</p>
            <address className="not-italic space-y-2 text-sm text-white/85">
              <p>
                <span className="text-white/75">Host:</span>{' '}
                <span className="font-semibold text-white">{HOSTS.host}</span>
              </p>
              <p>
                <span className="text-white/75">Co-host:</span>{' '}
                <span className="font-semibold text-white">{HOSTS.coHost}</span>
              </p>
              <p className="font-mono text-xs">
                <a
                  href={`mailto:${HOSTS.email}`}
                  className={`rounded-sm text-white/75 hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
                >
                  {HOSTS.email}
                </a>
              </p>
              <p className="font-mono text-xs tabular-nums text-white/75">
                <a
                  href={`tel:${HOSTS.phoneTel}`}
                  className={`rounded-sm hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
                >
                  {HOSTS.phoneDisplay}
                </a>{' '}
                · 08:00 – 20:00 IST
              </p>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/75">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Chaaya Neer, Bhimtal.</p>
          <p className="font-mono tabular-nums">Uttarakhand Tourism Registered Homestay</p>
        </div>

        <p className="pt-4 text-xs text-white/75">
          Made by{' '}
          <a
            href="https://d4rkr0n1n.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold text-white underline decoration-white/30 underline-offset-4 rounded-sm hover:text-gold hover:decoration-gold transition-colors duration-150 ${FOCUS_RING}`}
          >
            Mridul Roy
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{' '}
          with <span role="img" aria-label="love">❤️</span>
        </p>
      </div>
    </footer>
  );
}
