import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { MainLayout } from '@/layouts/MainLayout';
import { ROUTES } from '@/constants/routes';

const HomePage = lazy(() => import('@/pages/Home'));
const AboutPage = lazy(() => import('@/pages/About'));
const ProductsPage = lazy(() => import('@/pages/Products'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetail'));
const ProcessPage = lazy(() => import('@/pages/Process'));
const QualityPage = lazy(() => import('@/pages/Quality'));
const FaqPage = lazy(() => import('@/pages/Faq'));
const ContactPage = lazy(() => import('@/pages/Contact'));
const PrivacyPolicyPage = lazy(() => import('@/pages/Legal/PrivacyPolicy'));
const TermsPage = lazy(() => import('@/pages/Legal/Terms'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="h-10 w-10 rounded-full border-4 border-[#90E0EF] border-t-[#0077B6] animate-spin" />
    </div>
  );
}

export function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} />
            <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
            <Route path={ROUTES.PROCESS} element={<ProcessPage />} />
            <Route path={ROUTES.QUALITY} element={<QualityPage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route path={ROUTES.FAQ} element={<FaqPage />} />
            <Route path={ROUTES.CONTACT} element={<ContactPage />} />
            <Route path={ROUTES.PRIVACY} element={<PrivacyPolicyPage />} />
            <Route path={ROUTES.TERMS} element={<TermsPage />} />

            {/* Redirects from removed conversion pages to single Contact page */}
            <Route path="/bulk-orders" element={<Navigate to="/contact?type=bulk" replace />} />
            <Route path="/become-a-dealer" element={<Navigate to="/contact?type=dealer" replace />} />
            <Route path="/become-dealer" element={<Navigate to="/contact?type=dealer" replace />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
