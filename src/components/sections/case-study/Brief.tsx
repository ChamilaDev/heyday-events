import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";

type CaseStudy = typeof CaseStudyData;

/** Heading left (4 cols), two paragraphs right (cols 6–12). */
export function Brief({ study }: { study: CaseStudy }) {
  return (
    <section className="pb-20 md:pb-[120px]">
      <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          {/* Tomato as 13px text fails contrast on paper, so the colour moves to a dot. */}
          <p className="kicker flex items-center gap-2">
            <span aria-hidden="true" className="size-2 rounded-full bg-tomato" />
            {study.labels.brief}
          </p>
          <SplitHeadline as="h2" trigger="view" className="text-md-display mt-3.5" text={study.brief.heading} />
        </div>
        <Reveal className="flex flex-col gap-5 text-[19px] lg:col-span-7 lg:col-start-6">
          {study.brief.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
