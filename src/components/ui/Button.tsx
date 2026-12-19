import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-aqua-gradient text-white shadow-lg shadow-[#0077B6]/25 hover:shadow-[#00B4D8]/40 hover:opacity-95',
    secondary: 'bg-[#03045E] text-white hover:bg-[#02163A]',
    outline: 'border-2 border-[#0077B6] text-[#0077B6] hover:bg-[#0077B6]/10',
    ghost: 'text-[#03045E] hover:bg-[#00B4D8]/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/50 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
