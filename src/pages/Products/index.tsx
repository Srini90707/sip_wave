import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';

export default function ProductsPage() {
  return (
    <PageTransition>
      <SEO
        title="Products"
        description="Explore SIP WAVE packaged drinking water in 250ml, 500ml, 1L, 2L, 5L, and 20L jar formats."
        path="/products"
      />
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#03045E] leading-tight">
            Pure Hydration for Every Moment
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Choose from 250ml pocket bottles to 20L returnable dispenser jars.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <ContactCtaBand />
    </PageTransition>
  );
}
