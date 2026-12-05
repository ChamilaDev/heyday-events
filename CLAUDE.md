# Heyday — project rules for Claude Code

Heyday is the marketing website of an independent events studio (London · Lisbon · Dubai) that plans corporate events, weddings and festivals.
It is a **front-end website only**: no CMS, no database, no backend. Content lives in typed files in `src/content/`. Forms are front-end only (validate, then show a success state).

## Read these first
- `DESIGN.md` — the brand and design system. Follow it exactly.
- `MOTION.md` — every animation, with timings. Motion is a core part of this brand.
- `PAGES.md` — every page, its route and its sections in order.
- `design-system/globals.css` — tokens and base styles. Copy to `src/app/globals.css`.
- `design-system/motion.ts` — shared animation variants. Copy to `src/lib/motion.ts`.
- `content/site-content.ts` — all copy and data. Copy to `src/content/site-content.ts`.
- `reference/*.dc.html` — the approved designs as HTML. Open the matching file before building a page and match its layout, sizes and copy. They use plain CSS from `reference/heyday.css`; rebuild them with Tailwind and React components, don’t paste the HTML.

## Stack
- **Next.js 15 (App Router) + React + TypeScript (strict)**, static export friendly
- **Tailwind CSS v4**
- **motion** (the Framer Motion package, `motion/react`) for reveals, stagger, hover and page transitions
- **lenis** for smooth scrolling
- `next/font/google` for Bricolage Grotesque, Instrument Sans, Instrument Serif
- lucide-react only where an icon is needed (most graphics are custom inline SVG: the star mark, arrows)
- No UI kit. Build small components by hand; this brand should not look like a template.

## Folder structure
```
src/
  app/                 layout.tsx, page.tsx (home), about/, services/, work/, work/[slug]/, journal/, contact/
  components/layout/   Nav, MobileMenu, Footer, SmoothScroll (Lenis), PageTransition
  components/ui/       Button (ink/tomato/white/ghost with rotating arrow), Chip, Photo (placeholder), StarMark, Sticker, Marquee, Kicker, Reveal, SplitHeadline, Counter
  components/sections/ one file per reusable section (ServiceCards, WorkGrid, Numbers, Process, Quote, Faq…)
  content/site-content.ts
  lib/motion.ts, lib/utils.ts
```

## Rules
- Tokens only (`bg-tomato`, `text-ink`, `font-display`…). No stray hex values in components.
- **Photos:** use the `<Photo>` placeholder component everywhere (colour block, diagonal stripes, caption chip saying which shot belongs there). Every Photo takes `src?`, so a real image can drop in later via `next/image` with no layout change.
- Headlines use `SplitHeadline` (word-by-word rise). Big sections use `Reveal` on scroll. Respect `prefers-reduced-motion` everywhere: no movement, content simply visible.
- Accessible: semantic landmarks, one H1 per page, real buttons and links, labelled inputs, visible focus rings (2px tomato offset), contrast ≥ 4.5:1 (tomato and sunflower backgrounds always use ink text).
- Responsive: perfect at 1440, 1024, 768 and 390. Grids collapse to one column on mobile; the nav becomes a full-screen menu.
- Performance: animate only transform and opacity; marquees use CSS keyframes; lazy-load below-the-fold sections.
- After each step run `npm run build` and `npm run lint` and fix every error. No `any`.
