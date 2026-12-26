import { lazy } from 'react';

const loaders = {
  about: () => import('@/pages/About'),
  products: () => import('@/pages/Products'),
  productDetail: () => import('@/pages/ProductDetail'),
  process: () => import('@/pages/Process'),
  quality: () => import('@/pages/Quality'),
  faq: () => import('@/pages/Faq'),
  contact: () => import('@/pages/Contact'),
};

export const AboutPage = lazy(loaders.about);
export const ProductsPage = lazy(loaders.products);
export const ProductDetailPage = lazy(loaders.productDetail);
export const ProcessPage = lazy(loaders.process);
export const QualityPage = lazy(loaders.quality);
export const FaqPage = lazy(loaders.faq);
export const ContactPage = lazy(loaders.contact);
export const PrivacyPolicyPage = lazy(() => import('@/pages/Legal/PrivacyPolicy'));
export const TermsPage = lazy(() => import('@/pages/Legal/Terms'));
export const NotFoundPage = lazy(() => import('@/pages/NotFound'));

/** Downloads the main pages in the background so navigating to them is instant. */
export function prefetchPages() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return;
  // A failed prefetch is harmless: the page is requested again when it is opened.
  for (const load of Object.values(loaders)) load().catch(() => {});
}
