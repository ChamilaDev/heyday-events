import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { Counter } from "@/components/ui/Counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type CaseStudy = typeof CaseStudyData;

/** Split a display value like "€4.1M" or "7%" into the parts Counter needs. */
function parse(value: string) {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return null;
  const num = m[2].replace(/,/g, "");
  return { prefix: m[1], value: Number(num), decimals: num.includes(".") ? num.split(".")[1].length : 0, suffix: m[3] };
}

/** Cobalt "morning after" band: four results that count up, then the client quote. */
export function Results({ study }: { study: CaseStudy }) {
  return (
    <section className="mx-4 rounded-band bg-cobalt py-20 text-white md:py-[120px]">
      <div className="wrap">
        <p className="kicker mb-10 text-sun">{study.labels.resultsKicker}</p>
        <RevealGroup as="ul" className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {study.results.map((r) => {
            const p = parse(r.value);
            const small = "suffix" in r ? r.suffix : undefined;
            const highlight = "highlight" in r && r.highlight;
            return (
              <RevealItem as="li" key={r.label}>
                <p className={cn("font-display text-[clamp(56px,6vw,96px)] leading-[0.9] font-extrabold tracking-[-0.04em]", highlight && "text-sun")}>
                  {p ? <Counter value={p.value} decimals={p.decimals} prefix={p.prefix} suffix={p.suffix} /> : r.value}
                  {small && <span className="text-[0.45em]">{small}</span>}
                </p>
                <p className="mt-3.5">{r.label}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <Reveal>
          <figure className="mt-16 md:mt-20">
            <blockquote className="serif-accent max-w-[980px] text-[clamp(30px,3.6vw,54px)] leading-[1.08]">
              <p>“{study.quote.text}”</p>
            </blockquote>
            <figcaption className="mt-6 font-semibold">{study.quote.by}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
