/**
 * Click-through links for contact details. Plain tel:/mailto: links do nothing on
 * many desktops (no dialer or mail app configured), so the site opens web apps instead.
 */

/** WhatsApp chat with a number, e.g. "+917980789278" → https://wa.me/917980789278. */
export function whatsappUrl(phoneE164: string): string {
  return `https://wa.me/${phoneE164.replace(/\D/g, '')}`;
}

/** Gmail's compose window with the "To" field filled in. */
export function gmailComposeUrl(email: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
}

/** Attributes for a link that opens an external site in a new tab. */
export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;
