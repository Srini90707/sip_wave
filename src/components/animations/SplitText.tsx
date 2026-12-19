import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface SplitTextProps {
  text: string;
  mode?: 'words' | 'chars';
  className?: string;
  delay?: number;
}

/**
 * Passive text reveal that never hides critical headings at opacity 0.
 */
export function SplitText({ text, className, delay = 0 }: SplitTextProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial={{ opacity: 0.92, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn('inline-block', className)}
    >
      {text}
    </motion.span>
  );
}
