import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export function Testimonials() {
  return (
    <section className="py-12 bg-[#F8FDFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trusted Nationwide"
          title="Loved by Homes, Chefs & Enterprises"
          subtitle="Stories from organizations and families who hydrate with SIP WAVE every day."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((t, idx) => (
            <Reveal key={t.id} delay={idx * 0.08}>
              <div className="glass rounded-3xl p-6 h-full flex flex-col justify-between">
                <div>
                  <Quote className="h-8 w-8 text-[#00B4D8]/40 mb-3" />
                  <p className="text-sm text-slate-700 leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#0077B6]/10">
                  <p className="font-heading text-sm font-bold text-[#03045E]">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role} • {t.city}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
