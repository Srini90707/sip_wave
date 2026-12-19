import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';
import { FAQS } from '@/data/faqs';

export default function FaqPage() {
  return (
    <PageTransition>
      <SEO title="FAQ" path="/faq" />
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <SectionHeading
          eyebrow="Help Center"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about SIP WAVE purity, packaging, and sustainability."
        />

        <div className="space-y-4">
          {FAQS.map((item) => (
            <article key={item.id} className="glass rounded-2xl p-6 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#00B4D8]">
                {item.category}
              </span>
              <h2 className="font-heading text-lg font-bold text-[#03045E]">
                {item.question}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCtaBand />
    </PageTransition>
  );
}
