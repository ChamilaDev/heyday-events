import Link from "next/link";
import { site, studios } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { FooterWordmark } from "./FooterWordmark";
import { NewsletterForm } from "./NewsletterForm";

// Placeholder profiles until the studio's real accounts are confirmed.
const socialHref: Record<string, string> = {
  Instagram: "https://www.instagram.com/",
  LinkedIn: "https://www.linkedin.com/",
  Vimeo: "https://vimeo.com/",
};

const linkClass = "rounded-sm text-base text-night-text transition-colors duration-200 hover:text-white";

function ColumnTitle({ children }: { children: string }) {
  return <h3 className="kicker font-sans text-sun">{children}</h3>;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden rounded-t-band bg-ink text-white">
      <div className="wrap pt-20 md:pt-[110px]">
        {/* CTA row */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end md:gap-10">
          <SplitHeadline
            as="h2"
            trigger="view"
            className="text-xl-display max-w-[860px]"
            text={["Got a date in mind? Let’s make some", { text: "noise.", accent: "serif", color: "sun" }]}
          />
          <Button href="/contact" variant="tomato" size="lg" className="shrink-0">
            Start planning
          </Button>
        </div>

        <div className="mt-16 mb-12 h-[1.5px] bg-night-line md:mt-20 md:mb-14" />

        {/* Four columns: newsletter · studios · sitemap · socials */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,2fr)_auto]">
          <div>
            <ColumnTitle>The Heyday letter</ColumnTitle>
            <p className="mt-3 max-w-[340px] text-base text-night-text">
              One email a month: what we built, what broke, and the venues we can’t stop talking about.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3 md:order-last md:col-span-2 xl:order-none xl:col-span-1">
            <h3 className="sr-only">Studios</h3>
            {studios.map((s) => (
              <address key={s.city} className="text-base not-italic">
                <p className="kicker text-sun">{s.city}</p>
                <p className="mt-3 text-night-text">
                  {s.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a href={`tel:${s.phone.replace(/\s/g, "")}`} className={`${linkClass} mt-1 block`}>
                    {s.phone}
                  </a>
                </p>
              </address>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-8 md:justify-self-end md:gap-12">
            <nav aria-label="Footer">
              <ColumnTitle>Studio</ColumnTitle>
              <ul className="mt-3 flex flex-col gap-2">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <ColumnTitle>Follow</ColumnTitle>
              <ul className="mt-3 flex flex-col gap-2">
                {site.socials.map((name) => (
                  <li key={name}>
                    <a href={socialHref[name]} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    Email us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <FooterWordmark />

      {/* Legal bar */}
      <div className="relative bg-sun text-ink">
        <div className="wrap flex flex-col gap-1.5 py-[18px] text-sm font-semibold md:flex-row md:items-center md:justify-between md:gap-4">
          <p>
            © {year} {site.legalName} · Registered in England {site.companyNo}
          </p>
          <p>London · Lisbon · Dubai</p>
        </div>
      </div>
    </footer>
  );
}
