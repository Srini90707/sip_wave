import { fetchWithTimeout } from '@/lib/fetchWithTimeout';

export interface ContactPayload {
  name: string;
  phone: string;
  location: string;
  email?: string;
  enquiryType: 'general' | 'bulk' | 'dealer' | 'product';
  product?: string;
  message?: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  message: string;
}

/**
 * Google Apps Script web app that records enquiries.
 * Override per environment with VITE_CONTACT_ENDPOINT in `.env`.
 */
const DEFAULT_CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyZYEJCXIIiUESmSHjxklA-cCMyeJQZiT6mRYZgi8iNQ85FWuHBJTWmNzQfNc22r574/exec';

const REQUEST_TIMEOUT_MS = 15_000;

export const CONTACT_MESSAGES = {
  success: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
  serverError: 'Unable to send your enquiry right now. Please call or WhatsApp us.',
  networkError: 'Network error while sending enquiry. Please try again or call us.',
} as const;

export async function submitContactEnquiry(payload: ContactPayload): Promise<ContactSubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_CONTACT_ENDPOINT;

  try {
    const res = await fetchWithTimeout(endpoint, REQUEST_TIMEOUT_MS, {
      method: 'POST',
      // text/plain keeps this a "simple" CORS request (no preflight), which Apps Script requires.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return res.ok
      ? { ok: true, message: CONTACT_MESSAGES.success }
      : { ok: false, message: CONTACT_MESSAGES.serverError };
  } catch {
    return { ok: false, message: CONTACT_MESSAGES.networkError };
  }
}
