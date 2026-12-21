import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { ProcessStory } from '@/pages/Home/sections/ProcessStory';

export default function ProcessPage() {
  return (
    <PageTransition>
      <SEO title="Our Process" path="/process" />
      <ProcessStory headingLevel="h1" />
    </PageTransition>
  );
}
