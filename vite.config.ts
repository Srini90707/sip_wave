import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Old enough for 2021+ smart-TV browsers and iOS 14; see also src/polyfills.ts.
    target: ['chrome79', 'edge79', 'firefox78', 'safari14'],
    sourcemap: false,
    // Images are served from /public; keep small SVG/icons inline, big assets as files.
    assetsInlineLimit: 4096,
    rolldownOptions: {
      output: {
        // Long-term cacheable vendor chunks: app deploys don't invalidate framework code.
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: 'motion',
              test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    css: false,
    testTimeout: 15_000,
  },
});
