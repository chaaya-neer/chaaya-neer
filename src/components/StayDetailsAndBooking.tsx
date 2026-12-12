'use client';

import { ARRIVAL_ROUTES, GUEST_REVIEWS, HOSTS, LONG_STAY_OFFER, RATE } from '../data/propertyData';
import { NEW_TAB, whatsappUrl } from '../lib/contactLinks';
import { AirbnbEmbed } from './AirbnbEmbed';
import { EnquiryForm } from './EnquiryForm';
import { LongStayOffer } from './LongStayOffer';

interface StayDetailsAndBookingProps {
  savedSpots: string[];
}

export function StayDetailsAndBooking({ savedSpots }: StayDetailsAndBookingProps) {
  return (
    <section id="details" className="py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-300 mx-auto px-5 sm:px-8">
        {/* Guest Receipts */}
        <div className="mb-16 lg:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono font-semibold text-cobalt mb-2">
                Real Guest Receipts <span aria-hidden="true">/</span> 4.94 Rated
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight text-ink">
                Why people keep extending their stay
              </h2>
            </div>
            <p className="text-xs font-mono tabular-nums text-ink-muted">
              68 verified Airbnb stays
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUEST_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-surface border border-hairline rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono font-semibold text-cobalt mb-3">
                    {review.highlight}
                  </p>
                  <p className="text-sm leading-[1.7] text-ink mb-6">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="pt-4 border-t border-hairline">
                  <p className="text-sm font-bold text-ink">{review.name}</p>
                  <p className="text-xs text-ink-muted mt-0.5 font-mono tabular-nums">
                    {review.origin} <span aria-hidden="true">·</span> {review.stayPeriod}{' '}
                    <span aria-hidden="true">·</span> {review.nights} nights
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-10">
            <AirbnbEmbed />
          </div>
        </div>

        {/* Getting Here & Chill House Basics */}
        <div className="pt-14 pb-16 lg:pb-24 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-semibold text-cobalt mb-2">
              Getting Here
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
              Easy train, flight, or weekend road trip
            </h3>

            <div className="overflow-x-auto bg-surface border border-hairline rounded-2xl px-5 sm:px-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-hairline text-xs font-mono text-ink-muted">
                    <th className="py-4 pr-4 font-medium">Starting Hub</th>
                    <th className="py-4 px-4 font-medium whitespace-nowrap">Distance</th>
                    <th className="py-4 pl-4 font-medium whitespace-nowrap">Drive</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline text-sm">
                  {ARRIVAL_ROUTES.map((route) => (
                    <tr key={route.hub} className="align-top">
                      <td className="py-4 pr-4">
                        <p className="font-bold text-ink">{route.hub}</p>
                        <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                          {route.notes}
                        </p>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-ink whitespace-nowrap">
                        {route.distance}
                      </td>
                      <td className="py-4 pl-4 font-mono text-xs font-semibold tabular-nums text-cobalt whitespace-nowrap">
                        {route.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-mono font-semibold text-cobalt mb-2">
              House Basics
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
              No 20-page rulebook — just 6 essentials
            </h3>

            <dl className="bg-surface border border-hairline rounded-2xl divide-y divide-hairline px-5 sm:px-6 text-sm">
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-ink-secondary">Check-in / Out</dt>
                <dd className="font-mono text-xs font-semibold tabular-nums text-ink text-right">
                  14:00 onwards / 11:00
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-ink-secondary">Suite rate</dt>
                <dd className="text-xs font-medium text-ink text-right max-w-[28ch]">
                  <span className="font-mono font-semibold tabular-nums text-cobalt">
                    {RATE.price} / night
                  </span>{' '}
                  for {RATE.guests}
                  <br />
                  {RATE.extraGuests}
                </dd>
              </div>
              <div className="py-4 flex items-center justify-between gap-4">
                <dt className="font-bold text-ink">Long-stay perk</dt>
                <dd className="px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-gold bg-oak-deep rounded-lg text-right">
                  {LONG_STAY_OFFER.discount.value} {LONG_STAY_OFFER.discount.condition}
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-ink-secondary">Cancellations</dt>
                <dd className="text-xs font-medium text-ink text-right max-w-[24ch]">
                  100% refund up to 7 days before check-in
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-ink-secondary">Vibe check</dt>
                <dd className="text-xs font-medium text-ink text-right max-w-[24ch]">
                  Acoustic music welcome; no outdoor speakers after 21:00
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-ink-secondary">Your hosts</dt>
                <dd className="text-xs font-medium text-ink text-right max-w-[24ch]">
                  {HOSTS.host} (host) & {HOSTS.coHost} (co-host)
                  <br />
                  <a
                    href={whatsappUrl(HOSTS.phoneTel)}
                    {...NEW_TAB}
                    aria-label={`WhatsApp ${HOSTS.phoneDisplay} (opens in a new tab)`}
                    className="font-mono tabular-nums text-cobalt hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-deep"
                  >
                    {HOSTS.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <LongStayOffer />

        {/* Direct booking enquiry (#reserve) */}
        <EnquiryForm savedSpots={savedSpots} />
      </div>
    </section>
  );
}
