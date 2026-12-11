// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HOSTS } from '../data/propertyData';
import { navigateTo } from '../lib/navigate';
import { EnquiryForm } from './EnquiryForm';

vi.mock('../lib/navigate', () => ({ navigateTo: vi.fn() }));

const navigateMock = vi.mocked(navigateTo);

function setup(savedSpots: string[] = []) {
  const user = userEvent.setup();
  render(<EnquiryForm savedSpots={savedSpots} />);
  const field = (label: string) => screen.getByLabelText(label);
  const fillValid = async () => {
    await user.type(field('Name'), 'Kabir Malhotra');
    await user.type(field('Phone No'), '9810000000');
    await user.type(field('Aadhaar No'), '123456789012');
    await user.type(field('Email Id'), 'kabir@example.com');
    await user.type(field('Query'), 'Two guests, 12 to 15 March.');
  };
  const submit = () => user.click(screen.getByRole('button', { name: /compose email/i }));
  return { user, field, fillValid, submit };
}

/** Subject and body of the last mailto: URL the form opened. */
function lastDraft() {
  const url = new URL(navigateMock.mock.lastCall![0]);
  return {
    to: url.pathname,
    subject: url.searchParams.get('subject'),
    body: url.searchParams.get('body'),
  };
}

beforeEach(() => navigateMock.mockClear());
afterEach(cleanup);

describe('EnquiryForm', () => {
  it('renders all five fields and the Compose Email button', () => {
    const { field } = setup();
    for (const label of ['Name', 'Phone No', 'Aadhaar No', 'Email Id', 'Query']) {
      expect(field(label)).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: /compose email/i })).toBeTruthy();
  });

  it('groups a typed Aadhaar number and stops at 12 digits', async () => {
    const { user, field } = setup();
    const aadhaar = field('Aadhaar No') as HTMLInputElement;
    await user.type(aadhaar, '1234-5678-9012-345');
    expect(aadhaar.value).toBe('1234 5678 9012');
  });

  // Regression: a 12-digit number starting with 1 (like the placeholder) was rejected.
  it('accepts a 12-digit Aadhaar number starting with 1', async () => {
    const { fillValid, submit } = setup();
    await fillValid();
    await submit();
    expect(screen.queryByText('Enter your 12-digit Aadhaar number.')).toBeNull();
    expect(navigateMock).toHaveBeenCalledTimes(1);
  });

  it('accepts a pasted Aadhaar number with spaces', async () => {
    const { user, field, fillValid, submit } = setup();
    await fillValid();
    await user.clear(field('Aadhaar No'));
    await user.click(field('Aadhaar No'));
    await user.paste('0123 4567 8901');
    await submit();
    expect(navigateMock).toHaveBeenCalledTimes(1);
    expect(lastDraft().body).toContain('Aadhaar No: 012345678901');
  });

  it('shows an error and opens nothing when the Aadhaar number is short', async () => {
    const { user, field, fillValid, submit } = setup();
    await fillValid();
    await user.clear(field('Aadhaar No'));
    await user.type(field('Aadhaar No'), '12345678901');
    await submit();
    expect(screen.getByText('Enter your 12-digit Aadhaar number.')).toBeTruthy();
    expect(field('Aadhaar No').getAttribute('aria-invalid')).toBe('true');
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('shows an error for every empty field', async () => {
    const { submit } = setup();
    await submit();
    expect(screen.getAllByRole('alert')).toHaveLength(5);
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('clears a field error once the guest edits that field', async () => {
    const { user, field, submit } = setup();
    await submit();
    expect(screen.getByText('Enter a valid email address.')).toBeTruthy();
    await user.type(field('Email Id'), 'k');
    expect(screen.queryByText('Enter a valid email address.')).toBeNull();
  });

  it('opens a mailto: draft to the hosts with every field', async () => {
    const { fillValid, submit } = setup(['Bhimtal Lake']);
    await fillValid();
    await submit();

    const draft = lastDraft();
    expect(draft.to).toBe(HOSTS.email);
    expect(draft.subject).toBe('Booking enquiry from Kabir Malhotra');
    expect(draft.body).toBe(
      [
        'Name: Kabir Malhotra',
        'Phone No: 9810000000',
        'Aadhaar No: 123456789012',
        'Email Id: kabir@example.com',
        '',
        'Query:',
        'Two guests, 12 to 15 March.',
        '',
        'Saved Bhimtal spots: Bhimtal Lake',
      ].join('\r\n')
    );
    expect(screen.getByRole('status').textContent).toMatch(/email app should now be open/i);
  });
});
