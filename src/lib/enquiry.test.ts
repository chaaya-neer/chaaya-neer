import { describe, expect, it } from 'vitest';
import {
  buildEnquiryEmail,
  EMPTY_ENQUIRY,
  type EnquiryValues,
  formatAadhaar,
  validateEnquiry,
} from './enquiry';

const VALID: EnquiryValues = {
  name: 'Kabir Malhotra',
  phone: '+91 98100 00000',
  aadhaar: '1234 5678 9012',
  email: 'kabir@example.com',
  query: 'Two guests, 12 to 15 March.',
};

describe('formatAadhaar', () => {
  it.each([
    ['123456789012', '1234 5678 9012'],
    ['1234 5678 9012', '1234 5678 9012'],
    ['1234-5678-9012', '1234 5678 9012'],
    ['0123  4567 8901', '0123 4567 8901'],
    ['12a34b56', '1234 56'],
    ['1234', '1234'],
    ['12345', '1234 5'],
    ['', ''],
  ])('formats %j as %j', (raw, expected) => {
    expect(formatAadhaar(raw)).toBe(expected);
  });

  it('stops at 12 digits', () => {
    expect(formatAadhaar('1234567890123456')).toBe('1234 5678 9012');
  });
});

describe('validateEnquiry', () => {
  it('accepts a complete enquiry', () => {
    expect(validateEnquiry(VALID)).toEqual({});
  });

  it('flags every field when the form is empty', () => {
    expect(Object.keys(validateEnquiry(EMPTY_ENQUIRY)).sort()).toEqual(
      ['aadhaar', 'email', 'name', 'phone', 'query']
    );
  });

  // Regression: numbers starting with 0 or 1 used to be rejected.
  it.each(['123456789012', '0123 4567 8901', '9999-9999-9999', '2345 6789 0123'])(
    'accepts Aadhaar %j',
    (aadhaar) => {
      expect(validateEnquiry({ ...VALID, aadhaar }).aadhaar).toBeUndefined();
    }
  );

  it.each(['12345678901', '1234 5678', '1234567890123', 'abcd efgh ijkl'])(
    'rejects Aadhaar %j',
    (aadhaar) => {
      expect(validateEnquiry({ ...VALID, aadhaar }).aadhaar).toBe(
        'Enter your 12-digit Aadhaar number.'
      );
    }
  );

  it('needs at least 10 digits in the phone number', () => {
    expect(validateEnquiry({ ...VALID, phone: '98100 00000' }).phone).toBeUndefined();
    expect(validateEnquiry({ ...VALID, phone: '98100 0000' }).phone).toBeDefined();
  });

  it.each(['kabir', 'kabir@', 'kabir@example', 'ka bir@example.com'])(
    'rejects email %j',
    (email) => {
      expect(validateEnquiry({ ...VALID, email }).email).toBeDefined();
    }
  );

  it('ignores surrounding spaces in name, email and query', () => {
    expect(
      validateEnquiry({ ...VALID, name: '  K  ', email: ' kabir@example.com ', query: '   hi   ' })
    ).toEqual({ name: expect.any(String), query: expect.any(String) });
  });
});

describe('buildEnquiryEmail', () => {
  it('puts each field on its own line, with Aadhaar as plain digits', () => {
    const { subject, body } = buildEnquiryEmail(
      { ...VALID, name: '  Kabir Malhotra ' },
      [],
      'Booking enquiry'
    );
    expect(subject).toBe('Booking enquiry from Kabir Malhotra');
    expect(body.split('\r\n')).toEqual([
      'Name: Kabir Malhotra',
      'Phone No: +91 98100 00000',
      'Aadhaar No: 123456789012',
      'Email Id: kabir@example.com',
      '',
      'Query:',
      'Two guests, 12 to 15 March.',
    ]);
  });

  it('adds saved Bhimtal spots when there are any', () => {
    const { body } = buildEnquiryEmail(VALID, ['Bhimtal Lake', 'Sattal'], 'Booking enquiry');
    expect(body.endsWith('\r\n\r\nSaved Bhimtal spots: Bhimtal Lake, Sattal')).toBe(true);
  });
});
