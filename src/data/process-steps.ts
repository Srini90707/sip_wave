import type { ProcessStep } from '@/types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Natural Source',
    subtitle: 'Protected Deep Aquifers',
    description:
      'Drawn from hydrologically protected deep aquifers far from industrial runoff, preserving natural mineral harmony.',
    metric: '180m Depth',
    color: '#0077B6',
  },
  {
    step: 2,
    title: 'Multi-Media Filtration',
    subtitle: 'Sand, Carbon & Micron',
    description:
      'Quartz sand and activated coconut-shell carbon beds remove suspended particles, odor, and trace organics.',
    metric: '0.2 Micron',
    color: '#0096C7',
  },
  {
    step: 3,
    title: 'UV Disinfection',
    subtitle: '254nm Germicidal Light',
    description:
      'High-intensity ultraviolet chambers neutralize 99.99% of microorganisms without adding any chemical aftertaste.',
    metric: '254nm UV-C',
    color: '#00B4D8',
  },
  {
    step: 4,
    title: 'Ozonation',
    subtitle: 'Active Oxygen Shield',
    description:
      'Medical-grade ozone infusion keeps water crystal-fresh and sanitizes the bottle interior moments before sealing.',
    metric: '0.4 ppm O₃',
    color: '#48CAE4',
  },
  {
    step: 5,
    title: 'Lab Testing',
    subtitle: '140+ Quality Checks',
    description:
      'Every batch undergoes automated inline TDS/pH telemetry plus NABL-accredited microbiological & chemical testing.',
    metric: 'pH 7.4 ± 0.1',
    color: '#90E0EF',
  },
  {
    step: 6,
    title: 'Aseptic Bottling',
    subtitle: 'Zero-Touch Cleanroom',
    description:
      'ISO Class-7 cleanroom lines rinse, fill, and cap every bottle untouched by human hands.',
    metric: '12,000 BPH',
    color: '#00B4D8',
  },
  {
    step: 7,
    title: 'Express Delivery',
    subtitle: 'UV-Shielded Fleet',
    description:
      'Dispatched in temperature-controlled, UV-shielded vehicles to retail hubs, offices, and doorsteps.',
    metric: '24h Dispatch',
    color: '#0077B6',
  },
];
