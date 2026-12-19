import { cn } from '@/lib/utils';

interface WaveDividerProps {
  className?: string;
  fillClassName?: string;
  flip?: boolean;
}

export function WaveDivider({
  className,
  fillClassName = 'fill-[#F8FDFF] dark:fill-[#02163A]',
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden leading-none pointer-events-none select-none',
        flip && 'rotate-180',
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative block w-[200%] h-14 sm:h-20 md:h-24 animate-wave-slow"
      >
        <path
          d="M0,64 C180,110 360,18 540,64 C720,110 900,18 1080,64 C1260,110 1350,40 1440,64 L1440,120 L0,120 Z"
          className={fillClassName}
          opacity="0.4"
        />
        <path
          d="M0,80 C200,30 400,115 600,72 C800,30 1000,115 1200,72 C1320,45 1380,60 1440,80 L1440,120 L0,120 Z"
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
