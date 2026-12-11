import { DEVELOPER, HOSTS, INSTAGRAM, LOCATION } from '../data/propertyData';
import { gmailComposeUrl, NEW_TAB, whatsappUrl } from '../lib/contactLinks';
import { ResilientImage } from './ResilientImage';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';

const FOOTER_LINKS = [
  { href: '#suite', label: 'The Room' },
  { href: '#gallery', label: 'Photo Tour' },
  { href: '#attractions', label: 'Bhimtal Bucket List' },
  { href: '#reserve', label: 'Booking Enquiry' },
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
              {LOCATION.address}
            </p>
            <p className="text-xs font-mono tabular-nums mt-3">
              <a
                href={LOCATION.mapsUrl}
                {...NEW_TAB}
                className={`text-gold underline decoration-gold/40 underline-offset-4 rounded-sm hover:decoration-gold transition-colors duration-150 ${FOCUS_RING}`}
              >
                {LOCATION.coordinates} · Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={INSTAGRAM.url}
                {...NEW_TAB}
                className={`shrink-0 rounded-lg ${FOCUS_RING}`}
              >
                <ResilientImage
                  src={INSTAGRAM.qrImage}
                  alt={`Instagram QR code for ${INSTAGRAM.handle} (opens in a new tab)`}
                  className="w-32 h-auto rounded-lg"
                  loading="lazy"
                />
              </a>
              <div>
                <p className="text-xs font-mono text-white/75 mb-1">Follow Along</p>
                <a
                  href={INSTAGRAM.url}
                  {...NEW_TAB}
                  className={`text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 rounded-sm hover:text-gold hover:decoration-gold transition-colors duration-150 ${FOCUS_RING}`}
                >
                  {INSTAGRAM.handle} on Instagram
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="text-xs text-white/60 mt-1">Scan the code or tap to follow.</p>
              </div>
            </div>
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
                  href={gmailComposeUrl(HOSTS.email)}
                  {...NEW_TAB}
                  aria-label={`Email ${HOSTS.email} in Gmail (opens in a new tab)`}
                  className={`rounded-sm text-white/75 hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
                >
                  {HOSTS.email}
                </a>
              </p>
              <p className="font-mono text-xs tabular-nums text-white/75">
                <a
                  href={whatsappUrl(HOSTS.phoneTel)}
                  {...NEW_TAB}
                  aria-label={`WhatsApp ${HOSTS.phoneDisplay} (opens in a new tab)`}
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

        <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1.5 text-xs text-white/75">
          <p>
            Made by{' '}
            <a
              href={DEVELOPER.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold text-white underline decoration-white/30 underline-offset-4 rounded-sm hover:text-gold hover:decoration-gold transition-colors duration-150 ${FOCUS_RING}`}
            >
              {DEVELOPER.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            with <span role="img" aria-label="love">❤️</span>
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-white/40">·</span>
          <a
            href={whatsappUrl(DEVELOPER.phoneTel)}
            {...NEW_TAB}
            aria-label={`WhatsApp ${DEVELOPER.name} at ${DEVELOPER.phoneDisplay} (opens in a new tab)`}
            className={`font-mono tabular-nums rounded-sm hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
          >
            {DEVELOPER.phoneDisplay}
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-white/40">·</span>
          <a
            href={gmailComposeUrl(DEVELOPER.email)}
            {...NEW_TAB}
            aria-label={`Email ${DEVELOPER.name} at ${DEVELOPER.email} in Gmail (opens in a new tab)`}
            className={`font-mono rounded-sm hover:text-gold transition-colors duration-150 ${FOCUS_RING}`}
          >
            {DEVELOPER.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
