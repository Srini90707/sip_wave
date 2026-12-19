import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
          }, 350);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 14) + 8);
      });
    }, 65);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02163A] text-white"
          aria-label="Loading SIP WAVE"
        >
          {/* Animated water-fill inside SIP WAVE text */}
          <div className="relative select-none">
            <span className="font-heading text-5xl sm:text-7xl font-black tracking-tight text-white/15">
              SIP WAVE
            </span>
            <div
              className="absolute inset-0 overflow-hidden transition-all duration-150 ease-out"
              style={{ clipPath: `inset(${100 - progress}% 0% 0% 0%)` }}
            >
              <span className="font-heading text-5xl sm:text-7xl font-black tracking-tight text-gradient-aqua">
                SIP WAVE
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm font-medium text-[#90E0EF]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#00B4D8] animate-ping" />
            <span className="tabular-nums">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
