import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// 1 column → 2×2 → 4 across, with 1.5px ink rules between cells at each size.
const cell = [
  "md:pr-6",
  "border-t-[1.5px] md:border-t-0 md:border-l-[1.5px] md:px-6",
  "border-t-[1.5px] md:pr-6 lg:border-t-0 lg:border-l-[1.5px] lg:px-6",
  "border-t-[1.5px] md:border-l-[1.5px] md:px-6 lg:border-t-0 lg:pr-0",
];

export function Facts({ facts }: { facts: (typeof CaseStudyData)["facts"] }) {
  return (
    <section aria-label="Project facts" className="pt-16 pb-20 md:pt-[72px] md:pb-[120px]">
      <div className="wrap">
        <RevealGroup as="ul" className="grid grid-cols-1 border-y-[1.5px] border-ink md:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <RevealItem as="li" key={f.label} className={cn("border-ink py-7", cell[i])}>
              <p className="kicker text-ink-2">{f.label}</p>
              <p className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">{f.value}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
