import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CounterProps {
  end: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function Counter({ end, suffix = '', decimals = 0, duration = 1.6 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reducedMotion) return;

    let frameId = 0;
    const startTime = performance.now();
    const totalMs = duration * 1000;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / totalMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, end, duration, reducedMotion]);

  // Reduced motion: show the final number immediately, no animation.
  const display = reducedMotion ? end : value;

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
