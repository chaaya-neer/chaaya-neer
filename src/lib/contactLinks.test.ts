import { describe, expect, it } from 'vitest';
import { gmailComposeUrl, mailtoUrl, whatsappUrl } from './contactLinks';

describe('contact links', () => {
  it('builds a WhatsApp link from digits only', () => {
    expect(whatsappUrl('+91 79807 89278')).toBe('https://wa.me/917980789278');
  });

  it('builds a Gmail compose link', () => {
    expect(gmailComposeUrl('a+b@example.com')).toBe(
      'https://mail.google.com/mail/?view=cm&fs=1&to=a%2Bb%40example.com'
    );
  });

  it('encodes the mailto subject and body, keeping line breaks', () => {
    const url = mailtoUrl('hosts@example.com', 'Hi & hello', 'Line 1\r\nLine 2');
    expect(url).toBe(
      'mailto:hosts@example.com?subject=Hi%20%26%20hello&body=Line%201%0D%0ALine%202'
    );
    const params = new URL(url).searchParams;
    expect(params.get('subject')).toBe('Hi & hello');
    expect(params.get('body')).toBe('Line 1\r\nLine 2');
  });
});
