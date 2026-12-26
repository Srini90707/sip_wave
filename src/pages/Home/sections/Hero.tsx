import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SplitText } from '@/components/animations/SplitText';
import { Bubbles } from '@/components/animations/Bubbles';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { HeroBottle } from '@/components/product/HeroBottle';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { initial: true });

  return (
    <section
      ref={ref}
      className={cn(
        'relative lg:min-h-[calc(100vh-5rem)] flex items-center overflow-hidden bg-gradient-to-b from-[#F8FDFF] via-[#E6F7FC] to-[#F8FDFF] pt-5 pb-6 sm:pt-8 sm:pb-12',
        !inView && 'animations-paused'
      )}
    >
      <Bubbles />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#03045E] leading-[1.06]">
              <SplitText text="Nature's freshness" />
              <br />
              <span className="text-[#0077B6]">
                <SplitText text="in every sip." delay={0.15} />
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
              Drawn from protected deep aquifers and enriched with essential minerals. Crisp, clean
              hydration from 250ml pocket bottles to 20L returnable jars.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={ROUTES.CONTACT}
                className={buttonVariants({ className: 'sm:px-8 sm:py-4 sm:text-base' })}
              >
                Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className={buttonVariants({
                  variant: 'outline',
                  className: 'sm:px-8 sm:py-4 sm:text-base',
                })}
              >
                Explore Products
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroBottle active={inView} />
          </div>
        </div>
      </div>
    </section>
  );
}
