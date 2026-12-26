# SIP WAVE — Packaged Drinking Water

> _Nature's freshness in every sip._

Marketing website for **SIP WAVE**, built with React 19, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Quick start

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Requires Node.js 20.19+ (22 LTS recommended).

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the dev server                      |
| `npm run build`     | Type-check and build the production files |
| `npm run preview`   | Serve the production build locally        |
| `npm run typecheck` | Type-check only                           |
| `npm run lint`      | Lint with oxlint                          |
| `npm test`          | Run the unit tests (Vitest)               |
| `npm run format`    | Format with Prettier                      |

## Environment variables

Vite bakes these in at **build time**.

| Variable                | Purpose                                                |
| ----------------------- | ------------------------------------------------------ |
| `VITE_SITE_URL`         | Public site URL, used for canonical and social tags    |
| `VITE_CONTACT_EMAIL`    | Email shown on the site                                |
| `VITE_WHATSAPP_NUMBER`  | WhatsApp number (country code, digits only)            |
| `VITE_CONTACT_ENDPOINT` | Google Apps Script URL that receives contact enquiries |

## Project structure

```
src/
  components/   UI, layout, animation and shared components
  constants/    Routes, navigation, contact and site config
  data/         Static content (products, FAQs, testimonials, ...)
  hooks/        Reusable hooks
  layouts/      MainLayout (header, footer, page Suspense boundary)
  pages/        One folder per route, each lazy-loaded
  services/     Contact form submission
tests/unit/     Vitest + Testing Library tests
```

## Performance notes

- The home page is in the main bundle; every other page is a lazy-loaded chunk, prefetched in
  the background after load. React and Framer Motion are split into
  long-cached vendor chunks.
- Framer Motion uses `LazyMotion` with `m` components, so only the animation features in use ship.
- Images are WebP with explicit `width`/`height` (no layout shift), and the hero image is
  fetched at high priority.
- Fonts are self-hosted (`src/styles/fonts.css`, Latin only), so nothing third-party blocks the
  first paint.
- Mouse-wheel scrolling is smoothed with Lenis (`components/animations/SmoothScroll.tsx`). It loads
  after the first render and is skipped on touch-only devices and for reduced motion. Use
  `scrollToTop` from `lib/smoothScroll.ts` instead of `window.scrollTo`.
- Looping animations pause while off-screen.
- The hero bottle is the real product photo, rotated by a small WebGL shader
  (`components/product/rotatingBottle.ts`). If the photo changes, run `scripts/make-bottle-base.py`.
  Without WebGL or with reduced motion, visitors see the plain photo.
- Animations follow the visitor's "reduce motion" setting.

## Deployment

### Docker (nginx)

```bash
docker build -t sip-wave \
  --build-arg VITE_SITE_URL=https://your-domain \
  --build-arg VITE_CONTACT_ENDPOINT=https://script.google.com/macros/s/.../exec .
docker run -p 8080:80 sip-wave
```

`nginx.conf` serves `index.html` for all client-side routes, so refreshing `/products` works.
It also caches hashed assets for a year, gzips text files and sets basic security headers.

### Vercel / Netlify

Build command `npm run build`, output directory `dist`. Add a SPA rewrite of all paths to
`/index.html`.
