import Link from "next/link";
import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";

type CaseStudy = typeof CaseStudyData;

/** Back link, tag chips, mega H1 ("Nordlys / Summit 2026"), lead, then a near-full-bleed photo that wipes in. */
export function CaseHero({ study }: { study: CaseStudy }) {
  const words = study.title.split(" ");
  const last = words.pop() ?? "";
  return (
    <section className="pt-8 md:pt-10">
      <div className="wrap">
        <HeroFade>
          <Link
            href="/work"
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat text-[15px] font-semibold transition-[background-size] duration-350 hover:bg-[length:100%_2px]"
          >
            <span aria-hidden="true">← </span>
            {study.labels.back}
          </Link>
          <ul aria-label="Tags" className="mt-8 mb-6 flex flex-wrap gap-2.5">
            {study.tags.map((tag, i) => (
              <li key={tag}>
                <Chip active={i === 0}>{tag}</Chip>
              </li>
            ))}
          </ul>
        </HeroFade>
        <SplitHeadline
          as="h1"
          className="text-mega max-w-[1240px]"
          text={[`${words.join(" ")}\n${last}`, { text: study.year, accent: "serif", color: "cobalt" }]}
        />
        <HeroFade>
          <p className="text-lead mt-7 max-w-[760px]">{study.lead}</p>
        </HeroFade>
      </div>
      <div className="mx-4 mt-12 h-[360px] md:mt-14 md:h-[520px] lg:h-[680px]">
        <Photo color="cobalt" caption={study.heroPhoto} height="100%" rounded="band" priority />
      </div>
    </section>
  );
}
