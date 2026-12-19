import { mockSubmit } from '@/lib/mockSubmit';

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
  referenceId?: string;
}

/**
 * Submits the contact enquiry to VITE_CONTACT_ENDPOINT (e.g. Formspree / EmailJS)
 * or falls back to a simulated mockSubmit when no endpoint is configured.
 * TODO: Set VITE_CONTACT_ENDPOINT in .env to enable live form submissions.
 */
const DEFAULT_CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyZYEJCXIIiUESmSHjxklA-cCMyeJQZiT6mRYZgi8iNQ85FWuHBJTWmNzQfNc22r574/exec';

export async function submitContactEnquiry(
  payload: ContactPayload
): Promise<ContactSubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_CONTACT_ENDPOINT;

  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        return {
          ok: false,
          message: 'Unable to send your enquiry right now. Please call or WhatsApp us.',
        };
      }

      return {
        ok: true,
        message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      };
    } catch {
      return {
        ok: false,
        message: 'Network error while sending enquiry. Please try again or call us.',
      };
    }
  }

  return mockSubmit(payload);
}
