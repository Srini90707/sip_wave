import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import bottleMask from '@/assets/bottle-mask.webp';
import { createRotatingBottle, type RotatingBottle } from './rotatingBottle';

const PHOTO_URL = '/images/hero/sip-wave-bottle.webp';
const BASE_URL = '/images/hero/sip-wave-bottle-base.webp';

const HERO_SIZES = [
  { label: '250ml Pocket', scale: 0.78 },
  { label: '500ml Active', scale: 0.9 },
  { label: '1L Classic', scale: 1.02 },
];
const INITIAL_SIZE = 2; // 1L Classic
const SIZE_INTERVAL_MS = 3000;

interface HeroBottleProps {
  /** Pass `false` while off-screen to stop all animation. */
  active?: boolean;
}

/** The product photo, rotating. Without WebGL or with reduced motion it is simply the photo. */
export function HeroBottle({ active = true }: HeroBottleProps) {
  const reducedMotion = useReducedMotion();
  const photoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [bottle, setBottle] = useState<RotatingBottle | null>(null);
  const [index, setIndex] = useState(INITIAL_SIZE);
  const current = HERO_SIZES[index];

  useEffect(() => {
    if (!active || reducedMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SIZES.length);
    }, SIZE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [active, reducedMotion]);

  useEffect(() => {
    const photo = photoRef.current;
    const canvas = canvasRef.current;
    if (reducedMotion || !photo || !canvas || !('WebGL2RenderingContext' in window)) return;

    let cancelled = false;
    let created: RotatingBottle | undefined;

    const start = async () => {
      try {
        const next = await createRotatingBottle(canvas, {
          photo,
          baseUrl: BASE_URL,
          onContextLost: () => setBottle(null),
        });
        if (cancelled) {
          next.dispose();
          return;
        }
        created = next;
        setBottle(next);
      } catch {
        // No usable WebGL, or an image failed to load: keep the photo.
      }
    };
    // Wait for the page itself, so this never competes with the first paint.
    if (document.readyState === 'complete') void start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      created?.dispose();
      setBottle(null);
    };
  }, [reducedMotion]);

  useEffect(() => bottle?.setActive(active), [bottle, active]);

  return (
    <div className="relative flex h-80 sm:h-[32.5rem] items-center justify-center select-none">
      {/* Ambient multi-layered aqua glow */}
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-[#0077B6]/30 via-[#00B4D8]/35 to-[#90E0EF]/40 blur-3xl" />
      {/* White light behind the bottle, which the photo's own white background melts into */}
      <div className="pointer-events-none absolute h-72 w-72 sm:h-[30rem] sm:w-[26rem] bg-[radial-gradient(closest-side,white_30%,transparent)]" />
      <div className="pointer-events-none absolute bottom-3 sm:bottom-6 h-6 w-36 rounded-full bg-[#0077B6]/25 blur-md" />

      <div className="relative animate-[float_4.2s_ease-in-out_infinite]">
        <m.div
          initial={false}
          animate={{ scale: current.scale }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
          // Bottle-shaped, so only the photo's background fades and never the bottle.
          style={{
            maskImage: `url("${bottleMask}")`,
            maskSize: '100% 100%',
            WebkitMaskImage: `url("${bottleMask}")`,
            WebkitMaskSize: '100% 100%',
          }}
        >
          <img
            ref={photoRef}
            src={PHOTO_URL}
            alt="SIP WAVE water bottle"
            width={720}
            height={960}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="h-64 sm:h-[27rem] w-auto object-contain"
          />
          {/* `touch-pan-y`: a sideways swipe spins the bottle, a vertical one still scrolls. */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              'absolute inset-0 h-full w-full touch-pan-y cursor-grab active:cursor-grabbing',
              !bottle && 'invisible'
            )}
          />
        </m.div>
      </div>

      {/* Live Auto-Cycling Size Pill */}
      <div className="glass pointer-events-none absolute bottom-2 sm:bottom-6 right-2 sm:right-6 z-20 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0077B6]">
        {current.label}
      </div>
    </div>
  );
}
