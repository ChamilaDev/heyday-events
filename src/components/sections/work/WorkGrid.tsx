"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { projects, workPage } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { HeroFade } from "@/components/sections/HeroFade";
import { Photo } from "@/components/ui/Photo";

type Filter = (typeof workPage.filters)[number]["value"];
type Project = (typeof projects)[number];

// Mixed card sizes: each project keeps its height (by its place in the full list) so filtering only moves cards.
const heights = ["h-[380px] lg:h-[520px]", "h-[300px] lg:h-[400px]", "h-[340px] lg:h-[460px]"];
// Staggered columns: offsets follow the card's position in the filtered grid (2 columns at md, 3 at lg).
const mdOffset = ["md:mt-0", "md:mt-16"];
const lgOffset = ["lg:mt-0", "lg:mt-24", "lg:mt-10"];

const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.type === f).length);

/** Filter chips with counts + the staggered project grid. Cards animate out/in (AnimatePresence + layout) on filter change. */
export function WorkGrid() {
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);
  const label = workPage.filters.find((f) => f.value === filter)?.label ?? filter;

  return (
    <>
      <div className="wrap">
        <HeroFade className="mt-10 flex flex-wrap gap-2.5 md:mt-12">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
            {workPage.filters.map((f) => (
              <Chip key={f.value} active={filter === f.value} count={count(f.value)} onClick={() => setFilter(f.value)}>
                {f.label}
              </Chip>
            ))}
          </div>
        </HeroFade>
        <p className="sr-only" aria-live="polite">
          {`Showing ${shown.length} ${filter === "All" ? "" : `${label.toLowerCase()} `}projects`}
        </p>
      </div>

      <section aria-label="Projects" className="pt-14 pb-24 md:pt-16 md:pb-[140px]">
        <LayoutGroup>
          <ul className="wrap relative grid grid-cols-1 items-start gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-14 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => (
                <motion.li
                  key={p.slug}
                  id={p.slug}
                  layout="position"
                  className={cn("scroll-mt-28", mdOffset[i % 2], lgOffset[i % 3])}
                  initial={reduced ? false : { opacity: 0, scale: 0.96, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                  transition={reduced ? { duration: 0 } : { duration: 0.6, ease: easeOutExpo, layout: { duration: 0.6, ease: easeOutExpo } }}
                >
                  <ProjectCard project={p} heightClass={heights[projects.indexOf(p) % heights.length]} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>
      </section>
    </>
  );
}

/** Photo scales to 1.04 on hover; linked cards show an arrow badge, others a "Case study soon" chip. */
function ProjectCard({ project: p, heightClass }: { project: Project; heightClass: string }) {
  const linked = p.hasCaseStudy === true;

  const body: ReactNode = (
    <>
      <div className={cn("relative overflow-hidden rounded-card", heightClass)}>
        <Photo
          color={p.color}
          caption={p.photo}
          height="100%"
          className="transition-[scale] duration-[1.2s] ease-out-expo motion-safe:group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 right-4 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-bold text-ink">{p.type}</span>
        {linked ? (
          <span
            aria-hidden="true"
            className="absolute top-4 left-4 inline-flex size-12 scale-75 items-center justify-center rounded-full bg-ink text-white opacity-0 transition-[scale,opacity,rotate] duration-350 ease-out-expo group-hover:-rotate-45 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
          >
            <ArrowIcon size={18} />
          </span>
        ) : (
          <span className="absolute top-4 left-4">
            <Chip variant="white" dot="sun" className="h-8! px-3! text-[12.5px]!">
              {workPage.caseStudySoon}
            </Chip>
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h2 className="text-[26px] transition-[translate] duration-350 ease-out-expo motion-safe:group-hover:translate-x-1 md:text-[30px]">{p.title}</h2>
        <span className="text-sm font-semibold whitespace-nowrap">{p.year}</span>
      </div>
      <p className="mt-1 text-base text-ink-2">
        {p.place} · {p.stat}
      </p>
    </>
  );

  return linked ? (
    <Link href={`/work/${p.slug}`} className="group block rounded-card">
      {body}
    </Link>
  ) : (
    <article className="group">{body}</article>
  );
}
