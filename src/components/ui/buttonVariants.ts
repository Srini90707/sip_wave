import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4D8]/50 disabled:opacity-50 disabled:pointer-events-none';

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-aqua-gradient text-white shadow-lg shadow-[#0077B6]/25 hover:shadow-[#00B4D8]/40 hover:opacity-95',
  secondary: 'bg-[#03045E] text-white hover:bg-[#02163A]',
  outline: 'border-2 border-[#0077B6] text-[#0077B6] hover:bg-[#0077B6]/10',
  ghost: 'text-[#03045E] hover:bg-[#00B4D8]/10',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Returns the button class list so links (`<Link>`) can share the exact button look
 * without nesting a `<button>` inside an `<a>` (invalid HTML, broken keyboard focus).
 */
export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonVariantOptions = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
