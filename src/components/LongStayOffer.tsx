import { ArrowUpRight, BadgePercent, Car, House, Laptop, Utensils } from 'lucide-react';
import { HOSTS, LONG_STAY_OFFER } from '../data/propertyData';
import { NEW_TAB, whatsappUrl } from '../lib/contactLinks';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';

const FACILITY_ICONS = {
  work: Laptop,
  home: House,
  food: Utensils,
  pickup: Car,
  discount: BadgePercent,
} as const;

/** Long-stay discount panel (#long-stay), placed just above the enquiry form. */
export function LongStayOffer() {
  return (
    <section
      id="long-stay"
      aria-labelledby="long-stay-heading"
      className="scroll-mt-24 mb-16 lg:mb-24 bg-oak-deep text-white rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
    >
      <div className="lg:col-span-7">
        <p className="text-xs font-mono font-semibold text-gold mb-2">{LONG_STAY_OFFER.eyebrow}</p>
        <h3
          id="long-stay-heading"
          className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-5"
        >
          {LONG_STAY_OFFER.heading}
        </h3>
        <p className="max-w-[60ch] text-[15px] leading-relaxed text-white/80 mb-8">
          {LONG_STAY_OFFER.intro}
        </p>
        <p className="mb-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-4 bg-white/8 border border-gold/50 rounded-xl">
          <span className="font-display text-2xl sm:text-[28px] font-extrabold leading-none tabular-nums text-gold">
            {LONG_STAY_OFFER.discount.value}
          </span>
          <span className="text-sm font-semibold text-white">
            on stays of {LONG_STAY_OFFER.discount.condition}
          </span>
        </p>
        <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-gold text-balance mb-3">
          {LONG_STAY_OFFER.tagline}
        </p>
        <p className="text-sm text-white/80 mb-6">{LONG_STAY_OFFER.contactLine}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#reserve"
            className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold rounded-xl hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap ${FOCUS_RING}`}
          >
            {LONG_STAY_OFFER.enquireLabel}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={whatsappUrl(HOSTS.phoneTel)}
            {...NEW_TAB}
            aria-label={`${LONG_STAY_OFFER.whatsappLabel} (opens in a new tab)`}
            className={`inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-xl hover:bg-white/10 transition-colors duration-150 whitespace-nowrap ${FOCUS_RING}`}
          >
            {LONG_STAY_OFFER.whatsappLabel}
          </a>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-center pt-8 lg:pt-0 lg:pl-12 border-t lg:border-t-0 lg:border-l border-white/12">
        <h4 className="font-display text-xl font-bold text-white mb-5">
          {LONG_STAY_OFFER.facilitiesHeading}
        </h4>
        <ul className="space-y-4">
          {LONG_STAY_OFFER.facilities.map((facility) => {
            const Icon = FACILITY_ICONS[facility.icon];
            return (
              <li key={facility.title} className="flex items-start gap-3.5">
                <Icon className="w-5 h-5 mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">{facility.title}</p>
                  <p className="text-sm text-white/75 mt-0.5">{facility.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
