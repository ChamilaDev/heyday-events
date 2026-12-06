import { journalPage } from "@/content/site-content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";

export function JournalHero() {
  return (
    <section className="pt-10 pb-12 md:pt-14 md:pb-16">
      <div className="wrap">
        <HeroFade>
          <p className="kicker mb-7">{journalPage.kicker}</p>
        </HeroFade>
        <SplitHeadline
          as="h1"
          className="text-mega"
          text={[`${journalPage.heading.line1}\n`, { text: journalPage.heading.accent, accent: "serif", color: "cobalt" }]}
        />
      </div>
    </section>
  );
}
