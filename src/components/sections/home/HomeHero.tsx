import { home, site } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Sticker } from "@/components/ui/Sticker";
import { HeroFade } from "@/components/sections/HeroFade";
import { HeroPhotos } from "./HeroPhotos";

export function HomeHero() {
  const { line1, line2, accent } = home.heroHeadline;
  return (
    <section className="relative pt-6 pb-16 md:pt-10 md:pb-[72px]">
      <div className="wrap relative">
        <HeroFade className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-10">
          <p className="kicker">{site.tagline}</p>
          <p className="flex items-center gap-2.5 text-[15px] font-semibold">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-mint ring-4 ring-mint/25" />
            {site.booking}
          </p>
        </HeroFade>

        <SplitHeadline
          as="h1"
          className="text-mega"
          text={[line1, { pill: "tomato", photo: "Saltwater main stage at dusk" }, `\n${line2}`, { text: accent, accent: "serif", color: "cobalt" }]}
        />

        {/* Positioned wrapper: Sticker's own `relative inline-block` would override these classes. */}
        <div className="absolute top-14 right-14 hidden lg:block">
          <Sticker />
        </div>

        <HeroFade className="mt-8 flex flex-col items-start justify-between gap-8 md:mt-9 md:flex-row md:items-end">
          <p className="text-lead max-w-[540px]">{home.lead}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={home.heroCtas.primary.href}>{home.heroCtas.primary.label}</Button>
            <Button href={home.heroCtas.secondary.href} variant="outline">
              {home.heroCtas.secondary.label}
            </Button>
          </div>
        </HeroFade>
      </div>

      <div className="wrap mt-12 md:mt-14">
        <HeroPhotos />
      </div>
    </section>
  );
}
