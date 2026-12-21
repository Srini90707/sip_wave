import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <SEO title="Privacy Policy" path="/privacy-policy" />
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
        <h1 className="font-heading text-3xl font-bold">Privacy Policy</h1>
        <div className="glass rounded-3xl p-8 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            SIP WAVE respects your privacy. This frontend demo stores your shopping cart locally in
            your browser via localStorage and does not transmit personal data to any external
            server.
          </p>
          <p>
            When a backend is connected, contact and order details will be used solely to fulfill
            hydration deliveries and respond to enquiries.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
