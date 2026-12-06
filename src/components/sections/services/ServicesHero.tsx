import { servicesPage } from "@/content/site-content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";

/** "Six kinds of / unforgettable, one team." + lead. */
export function ServicesHero() {
  const { line1, accent, after } = servicesPage.heroHeadline;
  return (
    <section className="pt-10 pb-14 md:pt-14 md:pb-[100px]">
      <div className="wrap">
        <HeroFade>
          <p className="kicker mb-7">{servicesPage.kicker}</p>
        </HeroFade>
        <SplitHeadline
          as="h1"
          className="text-xl-display max-w-[1200px]"
          text={[`${line1}\n`, { text: accent, accent: "serif", color: "cobalt" }, after]}
        />
        <HeroFade>
          <p className="text-lead mt-8 max-w-[640px]">{servicesPage.lead}</p>
        </HeroFade>
      </div>
    </section>
  );
}
