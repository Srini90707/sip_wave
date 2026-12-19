import { Counter } from '@/components/animations/Counter';
import { Reveal } from '@/components/animations/Reveal';

const STATS = [
  { label: 'Purity Assurance', value: 99.99, suffix: '%', decimals: 2 },
  { label: 'Cities Served', value: 48, suffix: '+', decimals: 0 },
  { label: 'Happy Customers', value: 250, suffix: 'K+', decimals: 0 },
  { label: 'Quality Tests / Day', value: 140, suffix: '+', decimals: 0 },
];

export function Stats() {
  return (
    <section className="py-16 bg-aqua-gradient text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STATS.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 0.08}>
              <div className="space-y-1 rounded-2xl p-4 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
                <div className="font-heading text-3xl sm:text-5xl font-black">
                  <Counter end={s.value} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-white/85 uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
