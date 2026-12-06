import { workPage } from "@/content/site-content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";

/** "The proof." + lead. The filter chips follow in WorkGrid. */
export function WorkHero() {
  return (
    <section className="pt-10 md:pt-14">
      <div className="wrap">
        <HeroFade>
          <p className="kicker mb-7">{workPage.kicker}</p>
        </HeroFade>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <SplitHeadline as="h1" className="text-mega" text={[workPage.heading.before, { text: workPage.heading.accent, accent: "serif", color: "tomato" }]} />
          <HeroFade>
            <p className="text-lead max-w-[420px] md:pb-4">{workPage.lead}</p>
          </HeroFade>
        </div>
      </div>
    </section>
  );
}
