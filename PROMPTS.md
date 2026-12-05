# Heyday — prompts for Claude Code

Paste these **one at a time**, in order. Wait for each step to build and lint cleanly, check it in the browser (`npm run dev`), then paste the next one.

## Before you start

1. Unzip this pack and rename the folder to `heyday`, e.g. `E:\work\PORTFOLIO-PROJECTS\heyday`.
2. Keep `CLAUDE.md` at the top level of that folder, because Claude Code reads it automatically.
3. Open a terminal in the folder and run `claude`.

What's in the folder:

| File | What it is |
|---|---|
| `CLAUDE.md` | Rules, stack and folder structure that Claude Code follows on every prompt |
| `DESIGN.md` | Colour, type, shape, signature elements, components and voice |
| `MOTION.md` | Every animation: what it does, when it runs, duration and easing |
| `PAGES.md` | Section-by-section spec for all 7 pages, plus Nav and Footer |
| `design-system/globals.css` | Tailwind v4 tokens and base classes |
| `design-system/motion.ts` | Shared motion variants |
| `content/site-content.ts` | All copy and data |
| `reference/` | The canvas designs as HTML. Open them in a browser to compare |

---

## Prompt 1 — Project setup

```
Read CLAUDE.md, DESIGN.md and MOTION.md first.

Set up the project in this folder (don't create a subfolder):
- Next.js 15 App Router, TypeScript, Tailwind CSS v4, ESLint, src/ directory, "@/*" import alias.
- Install motion and lenis. Don't add a UI kit.
- Fonts via next/font/google: Bricolage Grotesque (variable, weights 400–800), Instrument Sans (400–600), Instrument Serif (400, normal and italic). Expose them as --font-bricolage, --font-instrument-sans, --font-instrument-serif on <html>.
- Replace src/app/globals.css with design-system/globals.css. Copy design-system/motion.ts to src/lib/motion.ts and content/site-content.ts to src/content/site-content.ts.
- Add a SmoothScroll client provider using Lenis. Turn it off when prefers-reduced-motion is set.
- Root layout: paper background, ink text, metadata title "Heyday — Events people talk about for years".
- Create empty route stubs for /, /about, /services, /work, /work/[slug], /journal and /contact.

Run npm run build and npm run lint and fix everything before you finish.
```

## Prompt 2 — UI primitives and kit page

```
Build the shared primitives in src/components/ui, following DESIGN.md and MOTION.md exactly:

- Button: pill shape, variants ink / tomato / paper / outline, sizes md and lg. A round arrow badge on the right rotates -45° on hover; the button lifts 2px; press scales to 0.97. Works as a link (next/link) or a button.
- Chip: pill tag, variants with an optional colour dot, and an "active" state for filters.
- Photo: the photo placeholder from CLAUDE.md. Props are color, caption, aspect, rounded and optional src. With no src it renders a flat brand-colour block with a subtle grain and a small caption chip bottom-left; with src it renders next/image with object-cover. On scroll it reveals with a clip-path wipe.
- StarMark: the 8-point star SVG (path in DESIGN.md), with color and size props and an optional slow spin.
- Sticker: a circle with text on a circular path that spins (20s linear) and a StarMark in the middle.
- Marquee: an infinite horizontal loop, speed and direction props, pause on hover, static when reduced motion is on.
- SplitHeadline: splits a headline into words; each word rises from behind a mask with a stagger. Supports serif-italic accent words and the sun highlight.
- Reveal: a wrapper that fades and rises children in when they scroll into view (once).
- Counter: counts up from 0 to the value when in view, with decimals and suffix support.

Make a /kit page that shows every primitive and every variant on one page so I can check them. Build and lint.
```

## Prompt 3 — Nav, mobile menu, footer, page transitions

```
Build the layout pieces from PAGES.md (Nav and Footer sections):

- Nav: logo (StarMark + "heyday" wordmark), links, and a "Start a project" tomato Button. It is transparent at the top and turns into a floating white pill with a shadow after 40px of scroll. It hides when scrolling down and comes back when scrolling up. The active link gets an ink underline dot.
- MobileMenu: full-screen ink overlay below 1024px. Big display-size links that stagger in, the studios' contact details at the bottom, and a body scroll lock. Close on route change and on Escape. The burger morphs into an X.
- Footer: ink background. A big CTA row ("Got a date in mind?" + Button), four columns (studios, sitemap, socials, newsletter field), then the giant "heyday" wordmark across the full width rising on scroll, and a bottom row with legal name and company number.
- Page transition: wrap pages in a template.tsx with the pageEnter variant from motion.ts.

Add Nav and Footer to the root layout. Check at 375px, 768px and 1440px. Build and lint.
```

## Prompt 4 — Home

```
Build the Home page (/) section by section, exactly as PAGES.md describes, using content from site-content.ts and only the primitives from src/components/ui.
Open reference/Main.dc.html in a browser and match its layout, spacing and colours.

Put each section in src/components/sections/home/. Every section must have its on-load or on-scroll motion from MOTION.md: the hero headline word rise, the hero photos popping in tilted, the Sticker, the clients Marquee, the colour-highlighted statement, service cards with hover lift, the Counter numbers, the process steps, and the quote.

Build and lint, then check it at mobile and desktop widths.
```

## Prompt 5 — About

```
Build /about from PAGES.md, matching reference/About.dc.html. Sections go in src/components/sections/about/.
Include: the hero with stats, two tilted photos with parallax, the timeline (a line that draws itself as you scroll, and year cards revealing one by one), the values grid, the team grid (photo placeholders with name and role; on hover the photo tilts slightly and the role chip slides up), and the hiring band.
Build and lint.
```

## Prompt 6 — Services

```
Build /services from PAGES.md, matching reference/Services.dc.html.

- An interactive services list: 6 rows. Hovering (desktop) or tapping (mobile) a row opens it into a full-colour panel in that service's colour, with headline, intro, the "includes" list, size, lead time, the most recent event and a photo. Animate the height with motion's layout animation. Only one row is open at a time; the first is open by default.
- Three engagement cards. The "Full production" card is featured and slightly raised.
- Add-ons as a Marquee of chips.
- FAQ accordion: animated height, a plus icon that rotates into an X, keyboard accessible (button + aria-expanded).
Build and lint.
```

## Prompt 7 — Work and case study

```
Build /work and /work/[slug] from PAGES.md, matching reference/Work.dc.html and reference/CaseStudy.dc.html.

/work:
- Filter chips: All, Corporate, Private, Festival, with a count on each.
- A project grid of mixed card sizes. When the filter changes, cards animate out and in with AnimatePresence and layout animations.
- On card hover the photo scales to 1.04 and an arrow badge appears. Cards with hasCaseStudy link to /work/[slug]; the others show a "Case study soon" chip.

/work/[slug]:
- Use generateStaticParams for the projects that have a case study (nordlys-summit-2026).
- Sections: hero with tags and lead; a full-bleed hero photo with clip-path reveal; facts row; the brief; a gallery of 4 photos in an offset grid; the four "worlds" as numbered rows; results with Counters; the quote; and a big "Next project" band linking to the next project.
- notFound() for unknown slugs.
Build and lint.
```

## Prompt 8 — Journal and Contact

```
Build /journal and /contact from PAGES.md, matching reference/Journal.dc.html and reference/Contact.dc.html.

/journal:
- Featured post card (big photo, category, read time, author with initials avatar, date).
- Category filter chips that filter the post grid with AnimatePresence.
- 6 post cards with hover lift and photo zoom.
- Newsletter band with an email field and a fake submit that shows a "You're in" state.

/contact:
- Form with react-hook-form + zod: name, email, company (optional), event type (chip group, single select), budget (chip group), date (month input), guests, and message.
- Inline errors, a disabled submit while sending, and a fake 900ms submit.
- Success state: the form swaps out for the contact.success() message with a StarMark pop and confetti made from small brand-colour shapes (pure CSS/motion, no library). Include a "Send another" reset.
- Beside the form: the "first call" card for Jonas and the wedding note. Below: the three studio cards with phone and address.
No backend. Build and lint.
```

## Prompt 9 — QA and polish

```
Do a full QA pass on the whole site:

1. Responsive: check every page at 375, 768, 1024, 1440 and 1920px. Fix overflow, wrapping headlines and crowded spacing.
2. Motion: compare every section against MOTION.md. Nothing should animate twice, and nothing should jank. Use transform and opacity only. With prefers-reduced-motion on, all motion should be fades or off, Lenis off and marquees static.
3. Accessibility: one h1 per page, a logical heading order, alt text or aria-hidden on decorative elements, a visible focus ring (2px ink plus offset), colour contrast (never white text on tomato or sun), a skip link, and keyboard support for the menu, accordions and filters.
4. Performance: Lighthouse at 90+ on mobile. Lazy-load below-the-fold sections and next/font with display swap.
5. SEO: metadata and Open Graph per page, sitemap.ts, robots.ts.
6. Delete the /kit page, or move it to /_kit so it isn't routed.

List what you changed. Build and lint.
```

## Prompt 10 (optional) — Deploy

```
Prepare the project for Vercel: check that the build passes, add a README with setup and scripts, and initialise git with a sensible .gitignore and a first commit. Then tell me the exact commands to push to a new GitHub repo and import it into Vercel.
```

---

## Adding real photos later

Every placeholder is a `<Photo>` component. When you have images, put them in `public/images/` and add `src="/images/your-file.jpg"` to that `<Photo>`. The colour block disappears and the reveal animation stays.

## Tips

- If something drifts from the design, say: *"Compare this section with reference/X.dc.html and DESIGN.md and fix the differences."*
- If motion feels too much, say: *"Tone down motion on this page: halve the distances, shorten durations by a third, and drop the continuous animations."*
- Run `/clear` in Claude Code between big pages if the session gets long. CLAUDE.md is re-read automatically.
