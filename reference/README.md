# Reference designs

These are the Heyday canvas designs exported as HTML, one file per page:

- Main (Home), About, Services, Work, CaseStudy, Journal, Contact
- MobileHome: the home page at 390px wide
- Nav and Footer: shared parts

**They are visual specs, not code to copy.** They use canvas-only tags (`<dc-import>`, `{{holes}}`, `sc-for`) that won't run in Next.js, and child parts such as Nav and Footer won't render inside the pages. Open a file in a browser to see its layout, spacing and colours with heyday.css applied, then build the real thing with the components described in PAGES.md.
