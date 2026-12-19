import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export function ProductShowcase() {
  return (
    <section className="py-8 bg-[#F8FDFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pure Hydration Range"
          title="Every Size. Every Occasion."
          subtitle="From 250ml event bottles to 20L returnable dispenser jars, crafted with zero-touch aseptic precision."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PRODUCTS.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
