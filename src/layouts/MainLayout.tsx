import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/animations/ScrollProgress';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { scrollToTop } from '@/lib/smoothScroll';

function PageLoader() {
  // Full height keeps the footer off-screen, so it does not jump when the page appears.
  return (
    <div className="min-h-screen flex items-center justify-center" role="status">
      <div className="h-10 w-10 rounded-full border-4 border-[#90E0EF] border-t-[#0077B6] animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0077B6] focus:shadow-lg"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
