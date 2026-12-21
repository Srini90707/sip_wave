import { describe, expect, it, vi } from 'vitest';
import {
  CONTACT_MESSAGES,
  submitContactEnquiry,
  type ContactPayload,
} from '@/services/contactService';

const payload: ContactPayload = {
  name: 'Test User',
  phone: '9876543210',
  location: 'Madhapur, Hyderabad',
  enquiryType: 'general',
};

describe('submitContactEnquiry', () => {
  it('posts the payload as a simple (text/plain) JSON request', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok'));

    const result = await submitContactEnquiry(payload);

    expect(result).toEqual({ ok: true, message: CONTACT_MESSAGES.success });
    const [, init] = fetchMock.mock.calls[0];
    expect(init?.method).toBe('POST');
    expect(init?.headers).toEqual({ 'Content-Type': 'text/plain;charset=utf-8' });
    expect(JSON.parse(String(init?.body))).toEqual(payload);
  });

  it('reports a server error when the endpoint responds with a failure status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('nope', { status: 500 }));

    await expect(submitContactEnquiry(payload)).resolves.toEqual({
      ok: false,
      message: CONTACT_MESSAGES.serverError,
    });
  });

  it('reports a network error when the request throws', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(submitContactEnquiry(payload)).resolves.toEqual({
      ok: false,
      message: CONTACT_MESSAGES.networkError,
    });
  });
});
