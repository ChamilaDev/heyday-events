"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { journalCategories, journalPage, posts } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";

type Category = (typeof journalCategories)[number];

/** Category chips filtering a 3-column post grid; cards animate out/in with AnimatePresence + layout. */
export function PostGrid() {
  const reduced = usePrefersReducedMotion();
  const [category, setCategory] = useState<Category>("All");
  const shown = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <section aria-label="Articles" className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <div role="group" aria-label={journalPage.filterLabel} className="mb-10 flex flex-wrap gap-2.5 md:mb-12">
          {journalCategories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Chip>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {shown.length === 0 ? "No articles in this category yet" : `Showing ${shown.length} ${shown.length === 1 ? "article" : "articles"}`}
        </p>

        <LayoutGroup>
          <ul className="relative grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-14 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => (
                <motion.li
                  key={p.title}
                  layout="position"
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                  transition={reduced ? { duration: 0 } : { duration: 0.5, ease: easeOutExpo }}
                >
                  <article className="group flex flex-col gap-3.5">
                    <div
                      className={cn(
                        "h-[260px] overflow-hidden rounded-card transition-[translate,rotate] duration-450 ease-out-expo motion-safe:group-hover:-translate-y-2 md:h-[300px]",
                        i % 2 === 0 ? "motion-safe:group-hover:-rotate-[0.6deg]" : "motion-safe:group-hover:rotate-[0.8deg]",
                      )}
                    >
                      <Photo
                        color={p.color}
                        caption={p.photo}
                        height="100%"
                        className="transition-[scale] duration-[1.2s] ease-out-expo motion-safe:group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="kicker text-ink-2">
                      {p.category} · {p.read}
                    </p>
                    <h2 className="text-[28px] leading-[1.02]">{p.title}</h2>
                    <p className="text-base text-ink-2">{p.excerpt}</p>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
