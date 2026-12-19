import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

interface ContactCtaBandProps {
  title?: string;
  subtitle?: string;
}

export function ContactCtaBand({
  title = 'Talk to Us About Pure Hydration',
  subtitle = 'Whether for your home, office, event, or retail network — our team in Hyderabad is ready to help.',
}: ContactCtaBandProps) {
  return (
    <section className="py-16 bg-ocean-gradient text-white text-center px-4">
      <div className="mx-auto max-w-3xl space-y-5">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">{title}</h2>
        <p className="text-slate-200">{subtitle}</p>
        <div className="pt-2">
          <Link to={ROUTES.CONTACT}>
            <Button size="lg">
              Contact us <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
