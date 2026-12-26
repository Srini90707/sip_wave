import './polyfills';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { prefetchPages } from './routes/pages';
import 'lenis/dist/lenis.css';
import './styles/fonts.css';
import './styles/globals.css';
import './styles/animations.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

window.addEventListener('load', () => setTimeout(prefetchPages, 2000), { once: true });
