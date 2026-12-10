'use client';

import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { ARRIVAL_ROUTES, GUEST_REVIEWS, STAY_ADDONS } from '../data/propertyData';

const NIGHTLY_RATE_INR = 6800;
const GST_RATE = 0.12;
const LONG_STAY_THRESHOLD = 4;
const LONG_STAY_DISCOUNT = 0.1;

function formatDateInput(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysToDate(dateStr: string, daysToAdd: number): string {
  const base = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(base.getTime())) {
    return formatDateInput(14 + daysToAdd);
  }
  base.setDate(base.getDate() + daysToAdd);
  const year = base.getFullYear();
  const month = String(base.getMonth() + 1).padStart(2, '0');
  const day = String(base.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) ? diff : 0;
}

interface FormErrors {
  dates?: string;
  name?: string;
  email?: string;
  phone?: string;
}

interface StayDetailsAndBookingProps {
  savedSpots: string[];
  onRemoveSpot: (name: string) => void;
}

const TRIP_PRESETS = [
  { nights: 2, label: '2-Night Weekend' },
  { nights: 4, label: '4-Night Workcation · 10% Off' },
  { nights: 7, label: '7-Night Reset · 10% Off' },
] as const;

export function StayDetailsAndBooking({
  savedSpots,
  onRemoveSpot,
}: StayDetailsAndBookingProps) {
  // Default dates depend on "today", so set them after mount. Computing them during
  // render would bake the build date into the prerendered HTML and break hydration.
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');

  useEffect(() => {
    setCheckIn((prev) => prev || formatDateInput(14));
    setCheckOut((prev) => prev || formatDateInput(18));
  }, []);
  const [guests, setGuests] = useState<1 | 2>(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);
  const validNights = nights >= 1 && nights <= 30;

  const tariff = useMemo(() => {
    const billableNights = validNights ? nights : 0;
    const roomSubtotal = billableNights * NIGHTLY_RATE_INR;
    const longStayDiscount =
      billableNights >= LONG_STAY_THRESHOLD
        ? Math.round(roomSubtotal * LONG_STAY_DISCOUNT)
        : 0;
    const discountedRoom = roomSubtotal - longStayDiscount;

    const addonsTotal = selectedAddons.reduce((sum, addonId) => {
      const addon = STAY_ADDONS.find((item) => item.id === addonId);
      if (!addon) return sum;
      if (addon.unit === 'per night') {
        return sum + addon.priceInr * billableNights;
      }
      return sum + addon.priceInr;
    }, 0);

    const taxes = Math.round(discountedRoom * GST_RATE);
    const grandTotal = discountedRoom + addonsTotal + taxes;
    const perPersonTotal = Math.round(grandTotal / guests);
    const perPersonNight =
      billableNights > 0 ? Math.round(discountedRoom / billableNights / guests) : 0;

    return {
      billableNights,
      roomSubtotal,
      longStayDiscount,
      addonsTotal,
      taxes,
      grandTotal,
      perPersonTotal,
      perPersonNight,
    };
  }, [nights, validNights, selectedAddons, guests]);

  const applyPreset = (presetNights: number) => {
    setCheckOut(addDaysToDate(checkIn, presetNights));
    setErrors((prev) => ({ ...prev, dates: undefined }));
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!validNights) {
      nextErrors.dates =
        'Pick a check-out date at least 1 night (and up to 30 nights) after check-in.';
    }
    if (fullName.trim().length < 2) {
      nextErrors.name = 'Enter your name so we know who we are hosting.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const code = `DH-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  return (
    <section id="details" className="py-16 lg:py-24 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Guest Receipts */}
        <div className="mb-16 lg:mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-2">
                Real Guest Receipts <span aria-hidden="true">/</span> 4.94 Rated
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)]">
                Why people keep extending their stay
              </h2>
            </div>
            <p className="text-xs font-mono tabular-nums text-[var(--color-ink-muted)]">
              68 verified Airbnb stays
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUEST_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-3">
                    {review.highlight}
                  </p>
                  <p className="text-sm leading-[1.7] text-[var(--color-ink)] mb-6">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="pt-4 border-t border-[var(--color-hairline)]">
                  <p className="text-sm font-bold text-[var(--color-ink)]">{review.name}</p>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-0.5 font-mono tabular-nums">
                    {review.origin} <span aria-hidden="true">·</span> {review.stayPeriod}{' '}
                    <span aria-hidden="true">·</span> {review.nights} nights
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Getting Here & Chill House Basics */}
        <div className="pt-14 pb-16 lg:pb-24 border-t border-[var(--color-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-2">
              Getting Here
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)] mb-6">
              Easy train, flight, or weekend road trip
            </h3>

            <div className="overflow-x-auto bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl px-5 sm:px-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--color-hairline)] text-xs font-mono text-[var(--color-ink-muted)]">
                    <th className="py-4 pr-4 font-medium">Starting Hub</th>
                    <th className="py-4 px-4 font-medium whitespace-nowrap">Distance</th>
                    <th className="py-4 pl-4 font-medium whitespace-nowrap">Drive</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-hairline)] text-sm">
                  {ARRIVAL_ROUTES.map((route) => (
                    <tr key={route.hub} className="align-top">
                      <td className="py-4 pr-4">
                        <p className="font-bold text-[var(--color-ink)]">{route.hub}</p>
                        <p className="text-xs text-[var(--color-ink-secondary)] mt-1 leading-relaxed">
                          {route.notes}
                        </p>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs tabular-nums text-[var(--color-ink)] whitespace-nowrap">
                        {route.distance}
                      </td>
                      <td className="py-4 pl-4 font-mono text-xs font-semibold tabular-nums text-[var(--color-cobalt)] whitespace-nowrap">
                        {route.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-2">
              House Basics
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)] mb-6">
              No 20-page rulebook — just 5 essentials
            </h3>

            <dl className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl divide-y divide-[var(--color-hairline)] px-5 sm:px-6 text-sm">
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-[var(--color-ink-secondary)]">Check-in / Out</dt>
                <dd className="font-mono text-xs font-semibold tabular-nums text-[var(--color-ink)] text-right">
                  14:00 onwards / 11:00
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-[var(--color-ink-secondary)]">Long-stay perk</dt>
                <dd className="font-mono text-xs font-semibold tabular-nums text-[var(--color-cobalt)] text-right">
                  10% off 4+ nights auto-applied
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-[var(--color-ink-secondary)]">Cancellations</dt>
                <dd className="text-xs font-medium text-[var(--color-ink)] text-right max-w-[24ch]">
                  100% refund up to 7 days before check-in
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-[var(--color-ink-secondary)]">Vibe check</dt>
                <dd className="text-xs font-medium text-[var(--color-ink)] text-right max-w-[24ch]">
                  Acoustic music welcome; no outdoor speakers after 21:00
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <dt className="text-[var(--color-ink-secondary)]">Your hosts</dt>
                <dd className="text-xs font-medium text-[var(--color-ink)] text-right max-w-[24ch]">
                  Vikram & Kavita Bisht + on-site caretaker
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Interactive Split-Cost Calculator & Booking Inquiry (#reserve) */}
        <div
          id="reserve"
          className="scroll-mt-24 pt-14 border-t border-[var(--color-hairline)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[var(--color-cobalt)] mb-2">
                Trip Calculator & Direct Request
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)] mb-3">
                Check the exact split & lock your dates
              </h2>
              <p className="text-[15px] text-[var(--color-ink-secondary)] leading-relaxed">
                Tap a quick trip preset or pick exact dates to see both the full stay total and per-person split in real time.
              </p>
            </div>

            {/* Quick Duration Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {TRIP_PRESETS.map((preset) => {
                const isActive = nights === preset.nights;
                return (
                  <button
                    key={preset.nights}
                    type="button"
                    onClick={() => applyPreset(preset.nights)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-oak-deep)] ${
                      isActive
                        ? 'bg-[var(--color-oak-deep)] text-[var(--color-gold)] border-[var(--color-oak-deep)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-ink)] border-[var(--color-hairline)] hover:border-[var(--color-oak-deep)]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {submittedRef ? (
            <div className="bg-[var(--color-oak-deep)] text-white rounded-3xl p-7 sm:p-10 max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--color-gold)] text-[var(--color-oak-deep)]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono tabular-nums text-[var(--color-gold)] font-semibold">
                  Request Locked · Ref {submittedRef}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                You’re on the calendar radar, {fullName.trim()}.
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                Vikram & Kavita usually reply within 3 hours on WhatsApp ({phone.trim()}) or email ({email.trim()}) with exact availability. Zero upfront payment needed right now.
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/15 text-xs mb-6">
                <div>
                  <dt className="text-white/60 mb-1">Check-in</dt>
                  <dd className="font-mono tabular-nums font-bold text-white">{checkIn}</dd>
                </div>
                <div>
                  <dt className="text-white/60 mb-1">Check-out</dt>
                  <dd className="font-mono tabular-nums font-bold text-white">{checkOut}</dd>
                </div>
                <div>
                  <dt className="text-white/60 mb-1">Split ({guests} {guests === 1 ? 'guest' : 'guests'})</dt>
                  <dd className="font-mono tabular-nums font-bold text-[var(--color-gold)]">
                    {formatInr(tariff.perPersonTotal)} / person
                  </dd>
                </div>
                <div>
                  <dt className="text-white/60 mb-1">Full Total</dt>
                  <dd className="font-mono tabular-nums font-bold text-white">
                    {formatInr(tariff.grandTotal)}
                  </dd>
                </div>
              </dl>

              {savedSpots.length > 0 && (
                <p className="text-xs text-white/75 mb-6">
                  Attached Bhimtal shortlist: {savedSpots.join(' · ')}
                </p>
              )}

              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-5 py-2.5 text-xs font-bold text-[var(--color-oak-deep)] bg-[var(--color-gold)] rounded-xl hover:bg-[var(--color-gold-hover)] transition-colors duration-150 cursor-pointer"
              >
                Edit Dates or Details
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Form Inputs */}
              <div className="lg:col-span-7 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-3xl p-6 sm:p-8 space-y-7">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-4">
                    1. Dates & crew size
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        Check-in
                      </label>
                      <input
                        id="check-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          setErrors((prev) => ({ ...prev, dates: undefined }));
                        }}
                        className="w-full h-11 px-3 text-sm font-mono tabular-nums bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] focus:border-[var(--color-oak-deep)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="check-out"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        Check-out
                      </label>
                      <input
                        id="check-out"
                        type="date"
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          setErrors((prev) => ({ ...prev, dates: undefined }));
                        }}
                        className="w-full h-11 px-3 text-sm font-mono tabular-nums bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] focus:border-[var(--color-oak-deep)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5">
                        Guests
                      </span>
                      <div
                        role="group"
                        aria-label="Number of guests"
                        className="grid grid-cols-2 h-11 p-1 bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl"
                      >
                        {([1, 2] as const).map((count) => (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setGuests(count)}
                            className={`text-xs font-bold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                              guests === count
                                ? 'bg-[var(--color-oak-deep)] text-[var(--color-gold)]'
                                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                            }`}
                          >
                            {count === 1 ? 'Solo (1)' : 'Duo (2)'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  {errors.dates && (
                    <p role="alert" className="mt-2 text-xs text-red-700 font-semibold">
                      {errors.dates}
                    </p>
                  )}
                </div>

                {/* Add-ons */}
                <div className="pt-6 border-t border-[var(--color-hairline)]">
                  <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-4">
                    2. Add mountain extras (optional)
                  </h3>
                  <div className="space-y-3">
                    {STAY_ADDONS.map((addon) => {
                      const checked = selectedAddons.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                            checked
                              ? 'border-[var(--color-oak-deep)] bg-[var(--color-gold)]/25'
                              : 'border-[var(--color-hairline)] bg-[var(--color-canvas)]/60 hover:border-[var(--color-ink-muted)]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-1 w-4 h-4 accent-[var(--color-oak-deep)] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="text-sm font-bold text-[var(--color-ink)]">
                                {addon.label}
                              </span>
                              <span className="text-xs font-mono font-semibold tabular-nums text-[var(--color-cobalt)] shrink-0">
                                {formatInr(addon.priceInr)} · {addon.unit}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--color-ink-secondary)] mt-1 leading-relaxed">
                              {addon.description}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Saved Bhimtal Spots Shortlist */}
                {savedSpots.length > 0 && (
                  <div className="pt-6 border-t border-[var(--color-hairline)]">
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
                        Your saved Bhimtal spots ({savedSpots.length})
                      </h3>
                      <a
                        href="#attractions"
                        className="text-xs font-semibold text-[var(--color-cobalt)] hover:underline whitespace-nowrap"
                      >
                        Add more
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {savedSpots.map((spotName) => (
                        <button
                          key={spotName}
                          type="button"
                          onClick={() => onRemoveSpot(spotName)}
                          aria-label={`Remove ${spotName} from your trip shortlist`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--color-ink)] bg-[var(--color-surface-tint)] border border-[var(--color-hairline)] rounded-lg hover:border-[var(--color-cobalt)] transition-colors duration-150 cursor-pointer"
                        >
                          <span>{spotName}</span>
                          <X className="w-3.5 h-3.5 text-[var(--color-ink-muted)]" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Guest Details */}
                <div className="pt-6 border-t border-[var(--color-hairline)]">
                  <h3 className="font-display text-2xl font-bold text-[var(--color-ink)] mb-4">
                    3. Where should we confirm?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="guest-name"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Kabir Malhotra"
                        className="w-full h-11 px-3.5 text-sm bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-oak-deep)] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-semibold">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="kabir@example.com"
                        className="w-full h-11 px-3.5 text-sm bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-oak-deep)] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-semibold">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        WhatsApp / Phone
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98100 00000"
                        className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-oak-deep)] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-semibold">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="guest-notes"
                        className="block text-xs font-semibold text-[var(--color-ink-secondary)] mb-1.5"
                      >
                        Anything else? (Optional)
                      </label>
                      <textarea
                        id="guest-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Coming by Shatabdi, vegetarian breakfast, celebrating a birthday, or need a local scooter rental tip."
                        className="w-full p-3.5 text-sm bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-oak-deep)] focus:outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky High-Contrast Deep Pine Tariff & Split Card */}
              <aside className="lg:col-span-5 bg-[var(--color-oak-deep)] text-white rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24">
                <div className="pb-5 mb-5 border-b border-white/15">
                  <p className="text-xs font-mono text-[var(--color-gold)] mb-1">
                    {guests === 2 ? 'Split Between 2 Guests' : 'Solo Stay Rate'}
                  </p>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                        {validNights ? formatInr(tariff.perPersonNight) : formatInr(NIGHTLY_RATE_INR / guests)}
                      </span>
                      <span className="text-xs text-white/70">
                        {' '}
                        / {guests === 2 ? 'person / night' : 'night'}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white/75">
                      Brekkie incl.
                    </span>
                  </div>
                </div>

                {validNights ? (
                  <dl className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between gap-4">
                      <dt className="text-white/75 tabular-nums">
                        {formatInr(NIGHTLY_RATE_INR)} × {tariff.billableNights}{' '}
                        {tariff.billableNights === 1 ? 'night' : 'nights'}
                      </dt>
                      <dd className="font-mono tabular-nums text-white">
                        {formatInr(tariff.roomSubtotal)}
                      </dd>
                    </div>

                    {tariff.longStayDiscount > 0 && (
                      <div className="flex justify-between gap-4 text-[var(--color-gold)]">
                        <dt>Workcation perk (10% off 4+ nights)</dt>
                        <dd className="font-mono tabular-nums font-semibold">
                          −{formatInr(tariff.longStayDiscount)}
                        </dd>
                      </div>
                    )}

                    {tariff.addonsTotal > 0 && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-white/75">
                          Mountain extras ({selectedAddons.length})
                        </dt>
                        <dd className="font-mono tabular-nums text-white">
                          {formatInr(tariff.addonsTotal)}
                        </dd>
                      </div>
                    )}

                    <div className="flex justify-between gap-4">
                      <dt className="text-white/75">GST (12%)</dt>
                      <dd className="font-mono tabular-nums text-white">
                        {formatInr(tariff.taxes)}
                      </dd>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/15 space-y-2">
                      <div className="flex justify-between items-baseline gap-4">
                        <dt className="font-bold text-white">Full Trip Total</dt>
                        <dd className="font-mono text-xl font-bold tabular-nums text-[var(--color-gold)]">
                          {formatInr(tariff.grandTotal)}
                        </dd>
                      </div>
                      {guests === 2 && (
                        <div className="flex justify-between items-baseline gap-4 text-xs text-white/75">
                          <dt>Each person pays total</dt>
                          <dd className="font-mono tabular-nums font-semibold text-white">
                            {formatInr(tariff.perPersonTotal)}
                          </dd>
                        </div>
                      )}
                    </div>
                  </dl>
                ) : (
                  <p className="text-sm text-white/75 py-4 mb-6">
                    Pick valid check-in and check-out dates to see your exact split.
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-extrabold text-[var(--color-oak-deep)] bg-[var(--color-gold)] rounded-xl hover:bg-[var(--color-gold-hover)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  Send Availability Request
                </button>

                <p className="text-xs text-white/65 mt-4 leading-relaxed">
                  No card needed now. Direct WhatsApp & email reply from Vikram & Kavita within 3 hours.
                </p>
              </aside>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
