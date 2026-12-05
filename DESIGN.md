# Heyday design system

**Personality:** vibrant, confident, a bit cheeky, but always professional. Think gig poster meets architecture studio. It must never look like an AI template: no gradient washes, no glassmorphism, no generic icon grids, no stock “Elevate your events” copy.

## 1. Colour
| Token | Hex | Use | Text on it |
|---|---|---|---|
| ink | #121212 | text, dark bands, footer, primary button | white / sun |
| paper | #fafaf7 | page background | ink |
| white | #ffffff | inputs on dark, chips on photos | ink |
| tomato | #ff4d2e | the loudest accent: CTAs, testimonial band, highlights | **ink only** |
| cobalt | #2d3af2 | numbers band, serif accent words, cards | white |
| sun | #ffc93c | stickers, highlight marks, footer wordmark, newsletter band | **ink only** |
| sun-deep | #b07f00 | sunflower used as text on paper | — |
| mint | #3ddc97 | success states, small accents | ink |
| blush | #ffb3d1 | occasional card/photo colour | ink |
| line | #e4e2dc | rare light hairlines | — |
| night-line / night-text | #3a3a3a / #c9c9c4 | hairlines and secondary text on ink | — |

Rule of thumb per section: one background plus at most two accents. Bands alternate paper → colour → paper → ink.

## 2. Type
- **Display:** Bricolage Grotesque 800, letter-spacing −0.035em, line-height 0.92. Sizes: mega `clamp(64px,10.5vw,168px)` (page H1s), xl `clamp(48px,7vw,104px)`, lg `clamp(40px,5vw,72px)`, md `clamp(28px,3vw,44px)`.
- **Accent:** Instrument Serif *italic* for 1–2 emphasis words inside display headlines (“roar.”, “noise”, “proof.”), often coloured cobalt or tomato. Also used for big quotes.
- **Body:** Instrument Sans 400/500/600, 17px/1.55. Lead 19–24px in ink-2.
- **Kicker:** 13px, 600, uppercase, +0.14em.
- **Numbers:** Bricolage 800 at 64–112px with −0.04em.

## 3. Shape & layout
- Container 1320px, 40px side padding (20px on mobile). 12-column grids with 20–24px gaps.
- Radius: 28px cards and photos, 36px large panels, 48px full-width colour bands (inset 16px from the page edge), 999px buttons and chips.
- Hairlines are 1.5px ink (process steps, timelines, FAQ, fact rows).
- Section spacing: 120–140px vertical. Hero top padding 40–56px.
- Slight rotations add energy: the client marquee is rotated −1.2°, cards tilt on hover.

## 4. Signature elements
- **Star mark:** 8-point star (`M20 0l4 13 13-4-9 11 9 11-13-4-4 13-4-13-13 4 9-11-9-11 13 4z`, viewBox 0 0 40 40). In the logo (tomato), list bullets, stickers and decoration.
- **Logo:** spinning tomato star + “heyday” in Bricolage 800, −0.05em, lowercase.
- **Sticker:** a circle (sunflower or ink) with text running round it on a path (“860 EVENTS · 31 COUNTRIES · SINCE 2014 ·”) and a star in the centre; spins slowly.
- **Inline pill:** a rounded photo/colour pill set inside a headline line (Home hero).
- **Marquees:** big Bricolage words separated by sunflower ✺ or tomato ● on ink.
- **Giant wordmark:** “heyday” in sunflower across the footer bottom, clipped by the edge.

## 5. Components
- **Button** (pill, h 56; 64 for hero/footer CTAs): label + a 38px round arrow badge on the right.
  - ink: ink bg, white text, sunflower badge with ink arrow
  - tomato: tomato bg, ink text, ink badge with white arrow
  - white: white bg, ink text, tomato badge
  - ghost: transparent, 1.5px inset outline in currentColor, no badge
- **Chip:** pill h 40, 1.5px ink outline, 15px/600; selected = ink fill, white text.
- **Photo:** rounded colour block (any brand colour via `--c`) with 135° white stripes at 9% and a caption chip bottom-left (ink 82%, white 12.5px/600, sunflower dot). Takes `src`, `alt`, `caption`, `color`, `ratio` or `height`.
- **Card (colour):** 28px radius, padding 28–36px, kicker number top, display title, short text, meta row with an arrow at the bottom.
- **Underline input:** no box, 2px ink bottom border (tomato on focus), uppercase kicker label above.
- **Number band:** cobalt, 48px radius, 4 columns of giant numbers with one in sunflower.
- **Quote band:** tomato, 48px radius, serif italic quote 36–68px, avatar circle (ink with sunflower initials).

## 6. Photography (placeholders now)
All photos are placeholders until real shots exist. Captions describe the shot needed. Art direction for the real photos: documentary, candid, warm practical light mixed with coloured stage light, people mid-moment, never posed stock.

## 7. Voice
Specific, warm, a bit funny. Lead with numbers and concrete details (“18,400 people, 3 stages, zero queues at the bar”). Short sentences. No clichés (“elevate”, “seamless”, “unforgettable experiences”).
