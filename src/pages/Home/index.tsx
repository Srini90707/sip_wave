import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';
import { Hero } from './sections/Hero';
import { ProductShowcase } from './sections/ProductShowcase';
import { WhySipWave } from './sections/WhySipWave';
import { ProcessStory } from './sections/ProcessStory';
import { Stats } from './sections/Stats';
import { Testimonials } from './sections/Testimonials';

export default function HomePage() {
  return (
    <PageTransition>
      <SEO title="Home" path="/" />
      <Hero />
      <ProductShowcase />
      <WhySipWave />
      <ProcessStory />
      <Stats />
      <Testimonials />
      <ContactCtaBand
        title="Talk to Us"
        subtitle="Need bulk supply, corporate 20L jars, or dealership details? Reach out to our team."
      />
    </PageTransition>
  );
}
