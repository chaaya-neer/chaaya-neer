/**
 * Pure logic for the direct-booking enquiry form (EnquiryForm.tsx), kept here so
 * it can be unit-tested without rendering anything.
 */

export type EnquiryField = 'name' | 'phone' | 'aadhaar' | 'email' | 'query';
export type EnquiryValues = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: '',
  phone: '',
  aadhaar: '',
  email: '',
  query: '',
};

/** Keeps up to 12 digits (dropping spaces, dashes etc.) and groups them as 1234 5678 9012. */
export function formatAadhaar(raw: string): string {
  return raw
    .replace(/\D/g, '')
    .slice(0, 12)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

/** Returns one message per invalid field; an empty object means the form can be sent. */
export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name so we know who we are hosting.';
  }
  if (values.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
  }
  if (values.aadhaar.replace(/\D/g, '').length !== 12) {
    errors.aadhaar = 'Enter your 12-digit Aadhaar number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (values.query.trim().length < 5) {
    errors.query = 'Tell us your dates, number of guests or question.';
  }
  return errors;
}

/** Subject and body of the email draft. Lines are joined with CRLF, as mail clients expect. */
export function buildEnquiryEmail(
  values: EnquiryValues,
  savedSpots: string[],
  subjectPrefix: string
): { subject: string; body: string } {
  const lines = [
    `Name: ${values.name.trim()}`,
    `Phone No: ${values.phone.trim()}`,
    `Aadhaar No: ${values.aadhaar.replace(/\D/g, '')}`,
    `Email Id: ${values.email.trim()}`,
    '',
    'Query:',
    values.query.trim(),
  ];
  if (savedSpots.length > 0) {
    lines.push('', `Saved Bhimtal spots: ${savedSpots.join(', ')}`);
  }
  return {
    subject: `${subjectPrefix} from ${values.name.trim()}`,
    body: lines.join('\r\n'),
  };
}
