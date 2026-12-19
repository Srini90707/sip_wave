# SIP WAVE — Packaged Drinking Water

> *Nature's freshness in every sip.*

A production-ready, frontend-only website for **SIP WAVE**, built with React 18, TypeScript, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lenis, React Three Fiber, and Zustand.

## Quick Start

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Type-check & build production bundle
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint
- `npx vitest run` — Run unit tests

## Animation Architecture

- **Preloader & Page Transitions**: Framer Motion `AnimatePresence` with liquid clip-path wipes.
- **3D Hero**: Lazy-loaded `@react-three/fiber` procedural bottle (`BottleScene.tsx`) with `Fallback2D.tsx` for mobile and `prefers-reduced-motion`.
- **Scroll Storytelling**: GSAP `ScrollTrigger` pinned 7-stage purification journey (`ProcessStory.tsx`) and horizontal-scroll product showcase (`ProductShowcase.tsx`), synced with Lenis smooth scrolling.
- **Micro-interactions**: Custom morphing `WaterCursor`, magnetic ripple buttons, 3D `TiltCard` with glare, and animated `WaveDivider` SVGs.

## Deployment

- **Vercel / Netlify**: Connect the repository, set build command `npm run build` and output directory `dist`.
- **Docker**: `docker build -t sip-wave . && docker run -p 8080:80 sip-wave`
