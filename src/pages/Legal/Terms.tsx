import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';

export default function TermsPage() {
  return (
    <PageTransition>
      <SEO title="Terms & Conditions" path="/terms" />
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-6">
        <h1 className="font-heading text-3xl font-bold">Terms & Conditions</h1>
        <div className="glass rounded-3xl p-8 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            All SIP WAVE packaged drinking water products comply with BIS IS:14543 standards.
            Returnable 20L jars remain the property of SIP WAVE Beverages Pvt. Ltd. and must be
            returned in undamaged condition.
          </p>
        </div>
      </section>
    </PageTransition>
  );
}
