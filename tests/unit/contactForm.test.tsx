import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CONTACT_MESSAGES } from '@/services/contactService';
import { renderAt } from './renderApp';

async function fillValidForm() {
  const user = userEvent.setup();
  await user.type(await screen.findByLabelText(/full name/i), 'Test User');
  await user.type(screen.getByLabelText(/phone number/i), '9876543210');
  await user.type(screen.getByLabelText(/^location$/i), 'Madhapur, Hyderabad');
  return user;
}

describe('contact form', () => {
  it('shows validation errors and does not send an invalid enquiry', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    renderAt('/contact');

    await user.click(await screen.findByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByText(/at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/valid 10-digit mobile number/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('confirms success only after the enquiry is sent, then clears the form', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok'));
    renderAt('/contact');
    const user = await fillValidForm();

    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByText(CONTACT_MESSAGES.success)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveValue('');
  });

  it('keeps the typed details when sending fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    renderAt('/contact');
    const user = await fillValidForm();

    await user.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByText(CONTACT_MESSAGES.networkError)).toBeInTheDocument();
    expect(screen.queryByText(CONTACT_MESSAGES.success)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveValue('Test User');
  });
});
