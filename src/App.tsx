import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import { AppRoutes } from '@/routes';

export default function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        {/* `strict` + `m` components keep the full framer-motion bundle out of the critical path. */}
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </MotionConfig>
        </LazyMotion>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
