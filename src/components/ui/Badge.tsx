import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'aqua' | 'mint' | 'dark';
  className?: string;
}

export function Badge({ children, variant = 'aqua', className }: BadgeProps) {
  const styles = {
    aqua: 'bg-[#00B4D8]/15 text-[#0077B6] dark:text-[#90E0EF] border-[#00B4D8]/30',
    mint: 'bg-[#90E0EF]/25 text-[#03045E] dark:text-[#90E0EF] border-[#90E0EF]/40',
    dark: 'bg-[#03045E] text-white border-[#03045E]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
