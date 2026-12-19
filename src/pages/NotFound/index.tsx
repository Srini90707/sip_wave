import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Waves } from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SEO title="404 - Lost in the Water" path="/404" />
      <section className="py-28 px-4 text-center max-w-xl mx-auto space-y-6">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-aqua-gradient text-white shadow-xl"
        >
          <Waves className="h-12 w-12" />
        </motion.div>
        <h1 className="font-heading text-5xl font-black text-[#03045E] dark:text-white">404</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Looks like you drifted into deep water. Let&apos;s bring you back to shore.
        </p>
        <Link to={ROUTES.HOME} className="inline-block">
          <Button size="lg">Back to Home</Button>
        </Link>
      </section>
    </PageTransition>
  );
}
