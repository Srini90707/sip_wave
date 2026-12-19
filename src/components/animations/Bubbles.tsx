import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const BUBBLES = [
  { size: 18, left: '8%', duration: 8, delay: 0 },
  { size: 28, left: '22%', duration: 11, delay: 1.5 },
  { size: 14, left: '38%', duration: 7, delay: 0.8 },
  { size: 34, left: '55%', duration: 12, delay: 2.2 },
  { size: 20, left: '72%', duration: 9, delay: 0.4 },
  { size: 24, left: '88%', duration: 10, delay: 1.8 },
];

export function Bubbles() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {BUBBLES.map((b, i) => (
        <motion.span
          key={i}
          style={{ width: b.size, height: b.size, left: b.left, bottom: -40 }}
          animate={{
            y: [0, -700],
            x: [0, i % 2 === 0 ? 18 : -18, 0],
            opacity: [0, 0.55, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-gradient-to-br from-white/50 to-[#90E0EF]/20 border border-white/40 backdrop-blur-[1px]"
        />
      ))}
    </div>
  );
}
