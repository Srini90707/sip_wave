import type Lenis from 'lenis';

let instance: Lenis | null = null;

/** Called by <SmoothScroll /> so other code can scroll without fighting the running animation. */
export function setSmoothScroller(lenis: Lenis | null) {
  instance = lenis;
}

/**
 * Jumps to the top of the page. Always use this instead of `window.scrollTo`:
 * a wheel glide still in progress would otherwise pull the page back down.
 */
export function scrollToTop() {
  if (instance) {
    instance.scrollTo(0, { immediate: true, force: true });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
