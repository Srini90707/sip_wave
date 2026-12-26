import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { TEAM } from '@/data/certifications';

const TIMELINE = [
  {
    year: '2021',
    title: 'First Aquifer Plant',
    desc: 'Commissioned our first 7-stage purification facility in Bengaluru.',
  },
  {
    year: '2023',
    title: '20L Circular Network',
    desc: 'Launched 85°C sanitized returnable jars for offices and homes.',
  },
  {
    year: '2025',
    title: '48+ Cities Nationwide',
    desc: 'Expanded UV-shielded fleet delivery across major Indian metros.',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <SEO title="About Us" path="/about" />
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-14">
        <SectionHeading
          as="h1"
          eyebrow="Our Story"
          title="Born from a Simple Promise: Pure, Honest Hydration"
          subtitle="SIP WAVE combines protected deep-aquifer sourcing with pharmaceutical-grade cleanroom bottling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal className="glass rounded-3xl p-8">
            <h2 className="font-heading text-2xl font-bold text-[#0077B6] dark:text-[#90E0EF]">
              Our Mission
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
              To deliver mineral-balanced, microbiologically pure drinking water in 100% recyclable
              and returnable formats—without compromise.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="glass rounded-3xl p-8">
            <h2 className="font-heading text-2xl font-bold text-[#0077B6] dark:text-[#90E0EF]">
              Our Vision
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
              A future where every home, office, and event hydrates sustainably with zero-waste
              circular packaging.
            </p>
          </Reveal>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-bold text-center mb-8">Our Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.1} className="glass rounded-3xl p-6">
                <span className="font-heading text-3xl font-black text-[#00B4D8]">{t.year}</span>
                <h3 className="mt-2 font-heading text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-bold text-center mb-8">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.1} className="glass rounded-3xl p-6 text-center">
                <img
                  src={m.image}
                  alt={m.name}
                  width={720}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 mx-auto object-contain mix-blend-multiply [mask-image:radial-gradient(circle_at_center,black_40%,transparent_72%)] mb-4"
                />
                <h3 className="font-heading text-lg font-bold">{m.name}</h3>
                <p className="text-xs font-semibold text-[#00B4D8]">{m.role}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{m.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
