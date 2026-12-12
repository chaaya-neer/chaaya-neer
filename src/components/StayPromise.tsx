import { ArrowUpRight } from 'lucide-react';
import { STAY_PROMISE } from '../data/propertyData';

/** Full-width statement band (#promise) between the suite and the Bhimtal guide. */
export function StayPromise() {
  return (
    <section
      id="promise"
      aria-labelledby="promise-heading"
      className="scroll-mt-16 bg-oak-deep text-white py-16 lg:py-24"
    >
      <div className="max-w-300 mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-mono font-semibold text-gold mb-3">{STAY_PROMISE.eyebrow}</p>
          <h2
            id="promise-heading"
            className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight text-white"
          >
            {STAY_PROMISE.phrases.map((phrase, index) => (
              <span key={phrase} className="block lg:inline">
                {index > 0 && ' '}
                {phrase}
              </span>
            ))}
          </h2>
        </div>

        <ul className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12">
          {STAY_PROMISE.points.map((point) => (
            <li key={point.value} className="py-7 md:py-8 md:px-8 text-center">
              <p className="font-display text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums text-gold">
                {point.value}
              </p>
              <p className="mt-3 mx-auto max-w-[38ch] text-[15px] leading-relaxed text-white/80">
                {point.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <a
            href="#long-stay"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold rounded-xl hover:bg-gold-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {STAY_PROMISE.ctaLabel}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
