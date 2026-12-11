'use client';

import { type FormEvent, useState } from 'react';
import { Mail } from 'lucide-react';
import { ENQUIRY_FORM, HOSTS } from '../data/propertyData';
import { gmailComposeUrl, mailtoUrl, NEW_TAB } from '../lib/contactLinks';
import {
  buildEnquiryEmail,
  EMPTY_ENQUIRY,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
  formatAadhaar,
  validateEnquiry,
} from '../lib/enquiry';
import { navigateTo } from '../lib/navigate';

interface EnquiryFormProps {
  /** Spots the guest saved in the Bhimtal guide; added to the email if any. */
  savedSpots: string[];
}

const INPUT_CLASS =
  'w-full h-11 px-3.5 text-sm bg-canvas border border-hairline rounded-xl text-ink placeholder:text-ink-muted focus:border-oak-deep focus:outline-none';

export function EnquiryForm({ savedSpots }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [composed, setComposed] = useState(false);

  const update = (field: EnquiryField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setComposed(false);
      return;
    }

    const { subject, body } = buildEnquiryEmail(values, savedSpots, ENQUIRY_FORM.emailSubject);
    navigateTo(mailtoUrl(HOSTS.email, subject, body));
    setComposed(true);
  };

  const fieldError = (field: EnquiryField) =>
    errors[field] ? (
      <p id={`enquiry-${field}-error`} role="alert" className="mt-1.5 text-xs text-red-700 font-semibold">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: EnquiryField) =>
    errors[field] ? `enquiry-${field}-error` : undefined;

  return (
    <div id="reserve" className="scroll-mt-24 pt-14 border-t border-hairline">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-mono font-semibold text-cobalt mb-2">
          {ENQUIRY_FORM.eyebrow}
        </p>
        <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.06] tracking-tight text-ink mb-3">
          {ENQUIRY_FORM.heading}
        </h2>
        <p className="text-[15px] text-ink-secondary leading-relaxed">{ENQUIRY_FORM.intro}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-surface border border-hairline rounded-3xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="enquiry-name" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Name
              </label>
              <input
                id="enquiry-name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => update('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describedBy('name')}
                placeholder="e.g. Kabir Malhotra"
                className={INPUT_CLASS}
              />
              {fieldError('name')}
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Phone No
              </label>
              <input
                id="enquiry-phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => update('phone', e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={describedBy('phone')}
                placeholder="+91 98100 00000"
                className={`${INPUT_CLASS} font-mono tabular-nums`}
              />
              {fieldError('phone')}
            </div>

            <div>
              <label htmlFor="enquiry-aadhaar" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Aadhaar No
              </label>
              <input
                id="enquiry-aadhaar"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={values.aadhaar}
                onChange={(e) => update('aadhaar', formatAadhaar(e.target.value))}
                aria-invalid={Boolean(errors.aadhaar)}
                aria-describedby={describedBy('aadhaar')}
                placeholder="1234 5678 9012"
                className={`${INPUT_CLASS} font-mono tabular-nums`}
              />
              {fieldError('aadhaar')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="enquiry-email" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Email Id
              </label>
              <input
                id="enquiry-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy('email')}
                placeholder="kabir@example.com"
                className={INPUT_CLASS}
              />
              {fieldError('email')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="enquiry-query" className="block text-xs font-semibold text-ink-secondary mb-1.5">
                Query
              </label>
              <textarea
                id="enquiry-query"
                rows={4}
                value={values.query}
                onChange={(e) => update('query', e.target.value)}
                aria-invalid={Boolean(errors.query)}
                aria-describedby={describedBy('query')}
                placeholder="Dates you have in mind, number of guests, arrival plans or any question."
                className="w-full p-3.5 text-sm bg-canvas border border-hairline rounded-xl text-ink placeholder:text-ink-muted focus:border-oak-deep focus:outline-none resize-none"
              />
              {fieldError('query')}
            </div>
          </div>

          {savedSpots.length > 0 && (
            <p className="mt-4 text-xs text-ink-secondary">
              Your saved Bhimtal spots ({savedSpots.join(' · ')}) will be added to the email.
            </p>
          )}

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-oak-deep bg-gold hover:bg-gold-hover rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-deep"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {ENQUIRY_FORM.submitLabel}
            </button>
            <p className="text-xs text-ink-muted" role="status">
              {composed ? (
                <>
                  Your email app should now be open with the enquiry. Nothing opened? Email{' '}
                  <a
                    href={gmailComposeUrl(HOSTS.email)}
                    {...NEW_TAB}
                    aria-label={`Email ${HOSTS.email} in Gmail (opens in a new tab)`}
                    className="text-cobalt hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-deep"
                  >
                    {HOSTS.email}
                  </a>
                  .
                </>
              ) : (
                <>Opens a draft to {HOSTS.email} in your email app.</>
              )}
            </p>
          </div>
        </form>

        <aside
          aria-labelledby="enquiry-aside-heading"
          className="lg:col-span-5 bg-oak-deep text-white rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24"
        >
          <p className="text-xs font-mono font-semibold text-gold mb-2">
            {ENQUIRY_FORM.asideEyebrow}
          </p>
          <h3
            id="enquiry-aside-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6"
          >
            {ENQUIRY_FORM.asideHeading}
          </h3>

          <ol className="space-y-4">
            {ENQUIRY_FORM.asideFields.map((field, index) => (
              <li key={field.label} className="flex gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 shrink-0 rounded-lg bg-gold text-oak-deep text-xs font-mono font-bold tabular-nums"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{field.label}</p>
                  <p className="text-xs text-white/75 leading-relaxed mt-0.5">{field.hint}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 pt-5 border-t border-white/15 text-xs text-white/65 leading-relaxed">
            {ENQUIRY_FORM.asideNote}
          </p>
        </aside>
      </div>
    </div>
  );
}
