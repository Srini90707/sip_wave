export interface MockSubmitResult {
  ok: boolean;
  message: string;
  referenceId?: string;
}

/**
 * Simulates an async API submission with a 1.2s delay.
 * TODO: Replace with real API endpoint call (e.g. fetch('/api/submit', ...)) when backend is connected.
 */
export async function mockSubmit<T>(_payload: T): Promise<MockSubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // 92% simulated success rate for realistic UX testing
  const isSuccess = Math.random() > 0.08;
  if (!isSuccess) {
    return {
      ok: false,
      message: 'Network hiccup — please try submitting again.',
    };
  }

  const ref = `SW-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    ok: true,
    message: 'Submitted successfully! Our team will reach out shortly.',
    referenceId: ref,
  };
}
