import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { StepNumber } from "@/components/sections/home/ProcessStep";
import { cn } from "@/lib/utils";

type CaseStudy = typeof CaseStudyData;

// Same order as the reference: tomato, cobalt, sunflower (as sun-deep text), ink.
const numberColor = ["text-tomato", "text-cobalt", "text-sun-deep", "text-ink"];

/** "Four worlds, one soundtrack": numbered rows that stagger in, each number sliding from the left. */
export function Worlds({ study }: { study: CaseStudy }) {
  return (
    <section className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <p className="kicker mb-3.5 text-cobalt">{study.labels.worldsKicker}</p>
        <SplitHeadline
          as="h2"
          trigger="view"
          className="text-lg-display mb-12 max-w-[900px] md:mb-14"
          text={[study.worldsHeading.before, { text: study.worldsHeading.accent, accent: "serif" }]}
        />
        <RevealGroup as="ol" step={0.12} className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
          {study.worlds.map((w, i) => (
            <RevealItem as="li" key={w.no} className="border-t-[1.5px] border-ink pt-7 pb-9">
              <StepNumber className={cn("font-display text-5xl leading-none font-extrabold", numberColor[i % numberColor.length])}>{w.no}</StepNumber>
              <h3 className="mt-3.5 text-[30px]">{w.title}</h3>
              <p className="mt-2.5 text-ink-2">{w.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
