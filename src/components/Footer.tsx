export function Footer() {
  return (
    <footer className="bg-[var(--color-oak-deep)] text-white py-14 lg:py-16 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-extrabold text-white tracking-tight"
            >
              Deodar House
            </a>
            <p className="text-sm text-white/75 mt-3 max-w-[38ch] leading-relaxed">
              Upper Lake Road, June Estate Ridge, Bhimtal, District Nainital, Uttarakhand 263136, India.
            </p>
            <p className="text-xs font-mono tabular-nums text-[var(--color-gold)] mt-3">
              29.3461° N, 79.5519° E · 1,370 m above sea level
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-mono text-white/55 mb-3">Jump To</p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#suite" className="hover:text-[var(--color-gold)] transition-colors">
                  The Room
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[var(--color-gold)] transition-colors">
                  Photo Tour
                </a>
              </li>
              <li>
                <a href="#attractions" className="hover:text-[var(--color-gold)] transition-colors">
                  Bhimtal Bucket List
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-[var(--color-gold)] transition-colors">
                  Trip Calculator
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-mono text-white/55 mb-3">Direct Host Line</p>
            <ul className="space-y-2 text-sm text-white/85">
              <li className="font-semibold text-white">Vikram & Kavita Bisht</li>
              <li className="font-mono text-xs tabular-nums text-white/75">
                stays@deodarhousebhimtal.in
              </li>
              <li className="font-mono text-xs tabular-nums text-white/75">
                +91 94120 48219 · 08:00 – 20:00 IST
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Deodar House, Bhimtal.</p>
          <p className="font-mono tabular-nums">Uttarakhand Tourism Registered Homestay</p>
        </div>
      </div>
    </footer>
  );
}
