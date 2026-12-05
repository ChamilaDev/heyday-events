# Heyday motion spec

Motion is part of the brand: confident, quick to start and soft to land. Use the `easeOutExpo` curve (0.2, 0.8, 0.2, 1) for almost everything.
**Only animate transform and opacity** (plus clip-path for photo reveals). Everything turns off under `prefers-reduced-motion`.
Variants live in `design-system/motion.ts`.

## On load (every page hero)
| Element | Animation | Timing |
|---|---|---|
| Kicker row, lead, buttons | fade in | 1s, 0.5s delay |
| H1 words (`SplitHeadline`) | rise from 60% below inside an overflow-hidden line | 0.9s each, 80ms stagger |
| Inline colour pill in the Home H1 | rises with its word | same stagger |
| Sticker badge | pop in (scale 0.6 → 1, −12° → 0, overshoot), then spins forever | pop 0.8s at 0.7s; spin 18s/turn |

## On scroll (`Reveal`, viewport once, 25% visible)
| Element | Animation |
|---|---|
| Section headings | words rise (same as hero, triggered on view) |
| Paragraphs, chips rows | rise 40px + fade, 0.8s |
| Card grids (services, values, team, work, journal) | stagger children 80ms, each rises 40px |
| Photos | clip-path wipe upward + scale 1.08 → 1, 1.2s |
| Numbers band | counters count up from 0 over 1.6s (`Counter`, eases out), suffixes (%, M) stay static |
| Process steps | stagger 120ms, the step number slides in from −20px |
| Hero photo grid (Home) | light parallax: left photo moves −40px, right +40px across the hero's scroll range (`useScroll` + `useTransform`) |

## Continuous
| Element | Animation |
|---|---|
| Client marquee (Home, tilted −1.2°) | CSS translateX loop, 32s, two copies of the content for a seamless loop; pauses on hover |
| Add-ons marquee (Services) | same, 48s |
| Star mark in the nav logo | spins, 12s/turn |
| Floating star in the testimonial | float 6s ease-in-out (±14px, ±4°) |

## Hover and press
| Element | Animation |
|---|---|
| Buttons | lift 2px; the round arrow badge rotates −45° (0.35s) |
| Text links | underline grows left → right (0.35s) |
| Nav links | underline scales in from the left |
| Cards and photos | lift 8px with −0.6° tilt (alternate +0.8° on every second card) |
| Work tiles | photo scales 1.04 inside its rounded frame; title shifts 4px right |
| Chips | background fills ink, 0.2s |
| Press (all clickables) | scale 0.98 |

## Interactions
| Where | Behaviour |
|---|---|
| Services list | selecting a service cross-fades the detail panel (0.35s) and animates the panel's background colour; the arrow badge rotates −45° and fills ink |
| FAQ | answer height animates open/closed (motion `layout` or AnimatePresence), plus icon rotates 45° and fills tomato |
| Work / Journal filters | grid items animate in and out with `AnimatePresence` + `layout` (fade + scale 0.96) |
| Mobile menu | full-screen ink panel slides down (0.5s); links rise in with a 60ms stagger |
| Contact form → success | form fades out, the mint success card scales in from 0.96 and the star pops |
| Page change | content fades/rises in 24px (0.6s); optional ink wipe panel |
| Smooth scroll | Lenis (lerp 0.1); disabled under reduced motion |
