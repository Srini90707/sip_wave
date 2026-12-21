import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

// Product image intrinsic size (all product shots share this aspect ratio).
const IMAGE_WIDTH = 720;
const IMAGE_HEIGHT = 960;

const SIZE_CLASSES: Record<string, string> = {
  'sw-250': 'h-24 sm:h-28',
  'sw-500': 'h-28 sm:h-32',
  'sw-1000': 'h-32 sm:h-36',
  'sw-2000': 'h-36 sm:h-38',
  'sw-5000': 'h-36 sm:h-38',
  'sw-20000': 'h-40',
};

export function ProductCard({ product }: ProductCardProps) {
  const defaultVariant = product.variants[0];
  const sizeClass = SIZE_CLASSES[product.id] || 'h-48 sm:h-52';

  return (
    <article className="glass rounded-3xl p-4 sm:p-5 flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center justify-between min-h-[24px] mb-1">
          {product.badge ? <Badge variant="aqua">{product.badge}</Badge> : <span />}
          <span className="text-xs font-semibold text-[#0077B6]">
            {defaultVariant.size.split(' ')[0]}
          </span>
        </div>

        <Link
          to={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative h-40 py-1 flex items-end justify-center"
        >
          <div className="pointer-events-none absolute inset-4 rounded-full bg-[#00B4D8]/10 blur-2xl group-hover:bg-[#00B4D8]/20 transition-colors" />
          <img
            src={product.image}
            alt=""
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
            loading="lazy"
            decoding="async"
            className={cn(
              'relative z-10 w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(circle_at_center,black_40%,transparent_72%)] transition-transform duration-500 group-hover:scale-105',
              sizeClass
            )}
          />
        </Link>

        <Link to={`/products/${product.slug}`} className="block py-1">
          <h2 className="font-heading text-lg font-bold text-[#03045E] group-hover:text-[#0077B6] transition-colors">
            {product.name}
          </h2>
        </Link>
        <p className="mt-1 text-xs text-slate-600 line-clamp-2">{product.tagline}</p>

        <ul className="mt-3 space-y-1">
          {product.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-xs text-slate-700">
              <Check className="h-3.5 w-3.5 text-[#00B4D8] shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 pt-3 border-t border-[#0077B6]/10">
        <Link
          to={`/contact?product=${product.slug}`}
          aria-label={`Enquire about ${product.name}`}
          className={buttonVariants({ size: 'sm', className: 'w-full' })}
        >
          Enquire now <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
