import { Droplets, ShieldCheck, Leaf, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

const REASONS = [
  {
    icon: Droplets,
    title: 'Balanced 7.4 pH',
    desc: 'Naturally alkaline-balanced water with 85–90 mg/L TDS for crisp, refreshing taste.',
  },
  {
    icon: ShieldCheck,
    title: '140+ Quality Checks',
    desc: 'Inline telemetry and NABL-accredited lab testing on every single production batch.',
  },
  {
    icon: Leaf,
    title: '100% Recyclable PET',
    desc: 'Lightweight eco-bottles and 85°C sanitized returnable 20L jars.',
  },
  {
    icon: Sparkles,
    title: 'Zero-Touch Bottling',
    desc: 'ISO Class-7 cleanroom lines ensure untouched purity from aquifer to seal.',
  },
];

export function WhySipWave() {
  return (
    <section className="py-8 bg-[#F8FDFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why SIP WAVE"
          title="Purity Engineered by Nature & Science"
          subtitle="Every bottle is a promise of mineral harmony, microbiological safety, and sustainable packaging."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="glass rounded-3xl p-6 h-full hover:-translate-y-1.5 transition-transform duration-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-gradient text-white shadow-md shadow-[#0077B6]/25">
                  <r.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#03045E] dark:text-white">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
