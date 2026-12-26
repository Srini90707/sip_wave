import type { CSSProperties } from 'react';

const BUBBLES = [
  { size: 18, left: '8%', duration: 8, delay: 0 },
  { size: 28, left: '22%', duration: 11, delay: 1.5 },
  { size: 14, left: '38%', duration: 7, delay: 0.8 },
  { size: 34, left: '55%', duration: 12, delay: 2.2 },
  { size: 20, left: '72%', duration: 9, delay: 0.4 },
  { size: 24, left: '88%', duration: 10, delay: 1.8 },
];

/** Pure CSS animation, so the bubbles run on the compositor instead of in JavaScript. */
export function Bubbles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      {BUBBLES.map((b, i) => (
        <span
          key={b.left}
          style={
            {
              width: b.size,
              height: b.size,
              left: b.left,
              bottom: -40,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
              '--bubble-sway': i % 2 === 0 ? '18px' : '-18px',
            } as CSSProperties
          }
          className="animate-bubble absolute rounded-full bg-gradient-to-br from-white/50 to-[#90E0EF]/20 border border-white/40"
        />
      ))}
    </div>
  );
}
