import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion, domAnimation } from 'framer-motion';
import { AppRoutes } from '@/routes';

/** Renders the real route tree at `path`, with the same providers as App. */
export function renderAt(path: string) {
  return render(
    <HelmetProvider>
      <LazyMotion features={domAnimation} strict>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </LazyMotion>
    </HelmetProvider>
  );
}
