import { Link } from 'react-router-dom';
import { Droplets, ArrowRight } from 'lucide-react';
import { SplitText } from '@/components/animations/SplitText';
import { Bubbles } from '@/components/animations/Bubbles';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Fallback2D } from '@/components/three/Fallback2D';
import { ROUTES } from '@/constants/routes';

export function Hero() {
  return (
    <section className="relative lg:min-h-[calc(100vh-5rem)] flex items-center overflow-hidden bg-gradient-to-b from-[#F8FDFF] via-[#E6F7FC] to-[#F8FDFF] pt-5 pb-6 sm:pt-8 sm:pb-12">
      <Bubbles />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="aqua">
              <Droplets className="h-3.5 w-3.5" />
              7-Stage Purified • Balanced pH 7.4
            </Badge>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#03045E] leading-[1.06]">
              <SplitText text="Nature's freshness" />
              <br />
              <span className="text-shimmer">
                <SplitText text="in every sip." delay={0.15} />
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
              Drawn from protected deep aquifers and enriched with essential minerals. Crisp,
              clean hydration from 250ml pocket bottles to 20L returnable jars.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to={ROUTES.CONTACT}>
                <Button size="md" className="sm:px-8 sm:py-4 sm:text-base">
                  Contact us <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to={ROUTES.PRODUCTS}>
                <Button variant="outline" size="md" className="sm:px-8 sm:py-4 sm:text-base">
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Fallback2D />
          </div>
        </div>
      </div>
    </section>
  );
}
