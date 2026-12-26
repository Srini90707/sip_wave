import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { ROUTES } from '@/constants/routes';
// The landing page ships with the main bundle; every other page is its own chunk.
import HomePage from '@/pages/Home';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ProcessPage,
  ProductDetailPage,
  ProductsPage,
  QualityPage,
  TermsPage,
} from './pages';

/**
 * The layout (header/footer) stays mounted across navigations; only the page
 * inside <Outlet /> swaps, and MainLayout owns the Suspense boundary for it.
 */
export function AppRoutes() {
  return (
    <Routes>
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

        {/* Legacy URLs: removed conversion pages now live on the single Contact page */}
        <Route path="/bulk-orders" element={<Navigate to="/contact?type=bulk" replace />} />
        <Route path="/become-a-dealer" element={<Navigate to="/contact?type=dealer" replace />} />
        <Route path="/become-dealer" element={<Navigate to="/contact?type=dealer" replace />} />
        <Route path="/login" element={<Navigate to={ROUTES.HOME} replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
