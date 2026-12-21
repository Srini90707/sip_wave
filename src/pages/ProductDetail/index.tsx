import { useParams, Link } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { buttonVariants } from '@/components/ui/buttonVariants';
import { Badge } from '@/components/ui/Badge';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';
import { ROUTES } from '@/constants/routes';
import NotFoundPage from '@/pages/NotFound';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  // Unknown slugs must render a real 404 instead of silently showing another product.
  if (!product) return <NotFoundPage />;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'SIP WAVE',
    },
  };

  return (
    <PageTransition>
      <SEO
        title={product.name}
        description={product.description}
        path={`/products/${product.slug}`}
        jsonLd={productJsonLd}
      />
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <Link
          to={ROUTES.PRODUCTS}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#0077B6] hover:underline mb-4 sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 glass rounded-3xl p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              width={720}
              height={960}
              fetchPriority="high"
              className="h-80 sm:h-96 w-auto object-contain"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            {product.badge && <Badge variant="aqua">{product.badge}</Badge>}

            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#03045E]">
              {product.name}
            </h1>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>

            <div className="pt-2">
              <Link
                to={`/contact?product=${product.slug}`}
                className={buttonVariants({ size: 'lg' })}
              >
                Enquire now <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {product.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-slate-700">
                  <Check className="h-4 w-4 text-[#00B4D8] shrink-0" /> {f}
                </div>
              ))}
            </div>

            {/* Specification Table */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0077B6]">
                Specifications & Mineral Composition
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="col-span-2 rounded-xl bg-white/60 p-3 sm:col-span-1">
                  <span className="block uppercase text-slate-500">Available Packs</span>
                  <span className="font-bold text-[#03045E]">
                    {product.variants.map((v) => v.size).join(', ')}
                  </span>
                </div>
                {Object.entries(product.minerals).map(([k, val]) => (
                  <div key={k} className="min-w-0 rounded-xl bg-white/60 p-3">
                    <span
                      className={`block break-words text-slate-500 ${k === 'ph' ? '' : 'uppercase'}`}
                    >
                      {k === 'ph' ? 'pH' : k}
                    </span>
                    <span className="font-bold text-[#03045E]">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactCtaBand />
    </PageTransition>
  );
}
