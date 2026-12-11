'use client';

import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AIRBNB_ASIDE, AIRBNB_LISTINGS } from '../data/propertyData';
import { NEW_TAB } from '../lib/contactLinks';

/**
 * Aside card with a short pitch and Airbnb's listing embeds side by side. The
 * links inside each frame are the fallback when the SDK can't load; once
 * loaded, the SDK turns every frame on the page into a listing card. The
 * script is added after mount so the prerendered HTML stays stable.
 */
export function AirbnbEmbed() {
  useEffect(() => {
    if (document.querySelector(`script[src="${AIRBNB_ASIDE.sdkUrl}"]`)) return;
    const script = document.createElement('script');
    script.src = AIRBNB_ASIDE.sdkUrl;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <aside
      aria-labelledby="airbnb-aside-heading"
      className="bg-surface border border-hairline rounded-2xl p-6 sm:p-8"
    >
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-mono font-semibold text-cobalt mb-2">
          {AIRBNB_ASIDE.eyebrow}
        </p>
        <h3
          id="airbnb-aside-heading"
          className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-3"
        >
          {AIRBNB_ASIDE.heading}
        </h3>
        <p className="text-[15px] text-ink-secondary leading-relaxed">
          {AIRBNB_ASIDE.body}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {AIRBNB_LISTINGS.map((listing) => (
          <div key={listing.id} className="flex flex-col items-center gap-4">
            <div
              className="airbnb-embed-frame w-full max-w-112.5 h-75 mx-auto"
              data-id={listing.id}
              data-view="home"
              data-hide-price="true"
            >
              <a href={listing.url} {...NEW_TAB}>
                View on Airbnb
              </a>
              <a href={listing.url} rel="nofollow noopener noreferrer" target="_blank">
                {listing.summary}
              </a>
            </div>
            <a
              href={listing.url}
              {...NEW_TAB}
              aria-label={`${AIRBNB_ASIDE.bookLabel}: ${listing.name} on Airbnb (opens in a new tab)`}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold hover:bg-gold-hover rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-deep"
            >
              {AIRBNB_ASIDE.bookLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </aside>
  );
}
