import Link from "next/link";
import { projects, type caseStudy as CaseStudyData } from "@/content/site-content";
import { ArrowIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type CaseStudy = typeof CaseStudyData;

/**
 * Tomato "Next project" band. Links to the next project's case study when it has one,
 * otherwise to its card on /work (each card carries its slug as an id).
 */
export function NextProject({ study }: { study: CaseStudy }) {
  const next = projects.find((p) => p.slug === study.next.slug);
  const href = next?.hasCaseStudy ? `/work/${study.next.slug}` : `/work#${study.next.slug}`;
  const words = study.next.title.split(" ");
  const last = words.pop();

  return (
    <section className="py-24 md:py-[140px]">
      <div className="wrap">
        <p className="kicker mb-5">{study.labels.next}</p>
        <Reveal>
          <Link
            href={href}
            className="group flex flex-col items-start justify-between gap-8 rounded-[40px] bg-tomato px-7 py-9 text-ink transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2 motion-safe:hover:-rotate-[0.4deg] md:flex-row md:items-center md:px-12 md:py-10"
          >
            <span>
              <span className="kicker block">{study.next.kicker}</span>
              <span className="mt-3 block font-display text-[clamp(48px,7vw,104px)] leading-[0.92] font-extrabold tracking-[-0.035em]">
                {words.join(" ")} <span className="serif-accent">{last}</span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-20 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-[rotate] duration-350 ease-out-expo group-hover:-rotate-45 md:size-24"
            >
              <ArrowIcon size={36} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
