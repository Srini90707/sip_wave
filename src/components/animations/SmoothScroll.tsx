import { useEffect } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { setSmoothScroller } from '@/lib/smoothScroll';

/**
 * Smooth mouse-wheel scrolling (Lenis). Loaded after the page renders, and only
 * where it helps: touch devices already scroll smoothly, and visitors who ask for
 * reduced motion keep plain native scrolling.
 */
export function SmoothScroll() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(any-pointer: fine)').matches) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    import('lenis')
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
        setSmoothScroller(lenis);
        destroy = () => {
          setSmoothScroller(null);
          lenis.destroy();
        };
      })
      .catch(() => {
        // Enhancement only: native scrolling keeps working if the chunk fails to load.
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [reducedMotion]);

  return null;
}
