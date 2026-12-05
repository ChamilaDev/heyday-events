import { home } from "@/content/site-content";
import type { HeadlinePart } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";

const accentFor = (style: string, text: string): HeadlinePart =>
  style === "sun-highlight"
    ? { text, accent: "highlight" }
    : { text, accent: "serif", color: style === "serif-tomato" ? "tomato" : "cobalt" };

/** "Conferences that feel like festivals…" with serif accents and the sunflower-highlighted "clockwork." */
export function Statement() {
  const parts = home.statement.flatMap((s) => [s.text, accentFor(s.style, s.accent)]);
  return (
    <section className="pt-24 pb-20 md:pt-[140px] md:pb-[120px]">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-7">{home.statementKicker}</p>
        </Reveal>
        <SplitHeadline
          as="h2"
          trigger="view"
          className="text-lg-display max-w-[1180px] leading-[1.02] font-bold tracking-[-0.03em]"
          text={parts}
        />
      </div>
    </section>
  );
}
