import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, ShieldCheck, Sparkles } from 'lucide-react';

const HERO_SIZES = [
  { label: '250ml Pocket', image: '/images/hero/sip-wave-bottle-3d.jpg', scale: 0.72 },
  { label: '500ml Active', image: '/images/hero/sip-wave-bottle-3d.jpg', scale: 0.84 },
  { label: '1L Classic', image: '/images/hero/sip-wave-bottle-3d.jpg', scale: 0.96 },
  { label: '2L Family', image: '/images/hero/sip-wave-bottle-3d.jpg', scale: 1.06 },
  { label: '5L Bulk', image: '/images/products/sip-wave-20l-jar.jpg', scale: 0.92 },
  { label: '20L Jar', image: '/images/products/sip-wave-20l-jar.jpg', scale: 1.05 },
];

export function Fallback2D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [index, setIndex] = useState(2); // Start at 1L Classic

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SIZES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SIZES[index];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 18, y: px * 24 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[280px] sm:h-[460px] items-center justify-center select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Ambient multi-layered aqua glow */}
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-[#0077B6]/30 via-[#00B4D8]/35 to-[#90E0EF]/40 blur-3xl" />

      {/* 3D Interactive Bottle Stage */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: [0, -14, 0],
        }}
        transition={{
          rotateX: { type: 'spring', stiffness: 180, damping: 18 },
          rotateY: { type: 'spring', stiffness: 180, damping: 18 },
          y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 flex items-center justify-center"
      >
        <div
          className="pointer-events-none absolute -bottom-8 h-6 w-36 rounded-full bg-[#0077B6]/25 blur-md"
          style={{ transform: 'translateZ(-40px)' }}
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.label}
              src={current.image}
              alt={`SIP WAVE ${current.label}`}
              initial={{ opacity: 0, scale: current.scale * 0.88 }}
              animate={{ opacity: 1, scale: current.scale }}
              exit={{ opacity: 0, scale: current.scale * 0.88 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-56 sm:h-96 w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(circle_at_center,black_40%,transparent_72%)] drop-shadow-[0_28px_36px_rgba(0,119,182,0.35)]"
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Live Auto-Cycling Size Pill */}
      <div className="glass absolute bottom-2 sm:bottom-6 right-2 sm:right-6 z-20 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0077B6]">
        {current.label}
      </div>

      {/* Floating Glassmorphic Mineral Callout Pills */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        className="glass absolute top-4 sm:top-10 left-1 sm:left-4 z-20 flex items-center gap-1.5 sm:gap-2 rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#03045E]"
      >
        <Droplets className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#00B4D8]" />
        <span>pH 7.4 Balanced</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="glass absolute bottom-6 sm:bottom-16 left-1 sm:left-2 z-20 flex items-center gap-1.5 sm:gap-2 rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#03045E]"
      >
        <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0077B6]" />
        <span>88 mg/L TDS</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.0 }}
        className="glass absolute top-1/2 -translate-y-1/2 right-1 sm:right-2 z-20 flex items-center gap-1.5 sm:gap-2 rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#03045E]"
      >
        <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500" />
        <span>7-Stage UV + O₃</span>
      </motion.div>
    </div>
  );
}
