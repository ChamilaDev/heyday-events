# Heyday pages

Each page has a reference design in `reference/`. Copy and data live in `src/content/site-content.ts`. Every page uses the shared Nav (top) and Footer (bottom).

| # | Page | Route | Reference |
|---|---|---|---|
| 1 | Home | `/` | Main.dc.html |
| 2 | About | `/about` | About.dc.html |
| 3 | Services | `/services` | Services.dc.html |
| 4 | Work | `/work` | Work.dc.html |
| 5 | Case study | `/work/nordlys-summit-2026` (template for `/work/[slug]`) | CaseStudy.dc.html |
| 6 | Journal | `/journal` | Journal.dc.html |
| 7 | Contact | `/contact` | Contact.dc.html |
| — | Mobile view of Home (reference only) | — | MobileHome.dc.html |
| — | Shared | Nav, Footer | Nav.dc.html, Footer.dc.html |

## Shared
**Nav** — 88px, paper. Logo (spinning tomato star + “heyday”). Links: Work, Services, About, Journal, Contact (active = tomato). “Plan an event” ink button. Mobile: round ink menu button → full-screen ink menu with 44px display links and a sunflower “Plan an event →”.
**Footer** — ink, 48px top radius. “Got a date? Let’s make some noise.” + tomato “Start planning”; hairline; newsletter (email + white “Join”), three studio addresses, Studio links; giant sunflower “heyday” wordmark; sunflower legal bar (company number, socials, privacy).

## 1 Home
1. Hero: kicker row (studio + cities | green dot “Now booking spring–autumn 2027”); mega H1 “We make [pill] / rooms *roar.*” (roar in cobalt serif); sunflower sticker top right; lead + “Plan an event” (ink) + “See our work” (ghost); photo layout: cobalt 6 cols × 520, then a column with a sunflower photo and an ink stat card (“18,400 people, 3 stages, zero queues at the bar.”), then a tomato 3-col photo.
2. Ink client marquee rotated −1.2°.
3. Statement: “Conferences that feel like *festivals.* Weddings that feel like *home.* Festivals that run like [clockwork highlighted in sunflower].”
4. Four service cards: tomato Corporate & brand, cobalt Weddings & private, sunflower Festivals & public, ink Design & production.
5. “Recent *noise*”: big Nordlys tile (7 cols) linking to the case study + two staggered tiles (Saltwater, Amara & Theo).
6. Cobalt numbers band: 860 events · 31 countries · 94% book again (sunflower) · 1.2M guests.
7. “How a Heyday *happens*”: 4 steps (Listen, Shape, Build, Show) separated by 1.5px rules.
8. Tomato quote band (Ingrid Solberg, Nordlys Audio) with floating star.

## 2 About
Hero “64 people who / live for the *night before.*” + lead + stats (12 years · 64 people · 3 studios) + two photos. “A short, *loud* history” timeline 2014–2026. Ink band “Four things we *won’t* compromise on” with four colour cards. “The people *behind it*” team grid (8). “Three studios, *one crew*” cards (London, Lisbon, Dubai).

## 3 Services
Hero “Six kinds of / *unforgettable,* one team.” Interactive: left list of six services (number, name, round arrow), right detail panel in the service’s colour (photo, headline, intro, 4 inclusions with star bullets, Typical size / Plan ahead / Recent). Ink band “Three ways to *work with us*” (Show crew from £18k · Full production from £60k [sunflower, raised] · Events partner retainer from £14k/month) + add-ons marquee. “Good *questions*” FAQ accordion (5).

## 4 Work
Hero “The *proof.*” + lead + filter chips with counts (All, Corporate, Private, Festivals). 3-column staggered grid of 9 projects (photo with type label, title, year, place · stat); offsets 0 / 96 / 40px per column. “Load 12 more projects” ghost button. Sunflower brands band with an ink “94% BOOK AGAIN” sticker.

## 5 Case study (Nordlys Summit 2026)
Back link, tag chips, mega H1, lead, full-width cobalt photo (680px, 40px radius). Facts row (Client, Venue, Scope, Timeline). Brief (heading left, two paragraphs right). Photo mosaic (5 + 7 cols). “Four worlds, one *soundtrack*” 2×2 numbered blocks. Cobalt results band (9.4/10 · €4.1M · 0 · 7%) + quote. Tomato “Next project” card with a round arrow.

## 6 Journal
Hero “Notes from / *backstage.*” Ink featured-article card (photo + category, title, excerpt, author). Category filter chips (All, Corporate, Weddings, Festivals, Production, Venues). 3-column post grid. Sunflower newsletter band with an underline input.

## 7 Contact
Hero “Tell us / the *plan.*” Form (7 cols): event type chips, name, email, company, date, guests, location, budget chips, message, tomato “Send the brief” + reply note. Success state: mint card with a popping star, “Got it, {first name}. Jonas will call you within one working day.”, and a reset button. Aside (4 cols): ink card with Jonas Weber, studio phone numbers card, sunflower wedding-call card.
