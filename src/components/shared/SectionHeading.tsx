import { SplitText } from '@/components/animations/SplitText';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  /** Use `h1` when this is the page's main heading (one per page). */
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl space-y-3',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <Heading className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#03045E] dark:text-white leading-tight">
        <SplitText text={title} />
      </Heading>
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
