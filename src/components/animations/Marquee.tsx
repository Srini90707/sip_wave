import { cn } from '@/lib/utils';

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden py-4 bg-aqua-gradient text-white select-none',
        className
      )}
    >
      <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-6 text-sm sm:text-base font-semibold tracking-wider uppercase whitespace-nowrap">
            <span>{item}</span>
            <span className="h-2 w-2 rounded-full bg-[#90E0EF]" />
          </div>
        ))}
      </div>
    </div>
  );
}
