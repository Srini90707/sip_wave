import { useParams, Link } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ContactCtaBand } from '@/components/shared/ContactCtaBand';
import { ROUTES } from '@/constants/routes';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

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
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0077B6] hover:underline mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 glass rounded-3xl p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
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
              <Link to={`/contact?product=${product.slug}`}>
                <Button size="lg">
                  Enquire now <ArrowRight className="h-4 w-4" />
                </Button>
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
                <div className="rounded-xl bg-white/60 p-3">
                  <span className="block uppercase text-slate-500">Available Packs</span>
                  <span className="font-bold text-[#03045E]">
                    {product.variants.map((v) => v.size).join(', ')}
                  </span>
                </div>
                {Object.entries(product.minerals).map(([k, val]) => (
                  <div key={k} className="rounded-xl bg-white/60 p-3">
                    <span className="block uppercase text-slate-500">{k}</span>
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
