"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs, servicesPage } from "@/content/site-content";
import { easeOutExpo } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { SplitHeadline } from "@/components/ui/SplitHeadline";

/** "Good questions": one answer open at a time (the first by default). Height animates; the plus turns into an X. */
export function Faq() {
  const baseId = useId();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const { before, accent } = servicesPage.faqHeading;
  const note = servicesPage.faqNote;

  return (
    <section className="py-24 md:py-[140px]">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SplitHeadline as="h2" trigger="view" className="text-lg-display" text={[before, { text: accent, accent: "serif", color: "tomato" }]} />
          <p className="mt-5 text-ink-2">
            {note.before}{" "}
            <Link
              href={note.href}
              className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat font-semibold text-ink transition-[background-size] duration-350 hover:bg-[length:100%_2px]"
            >
              {note.link}
            </Link>
            {note.after}
          </p>
        </div>

        <ul className="border-t-[1.5px] border-ink lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <li key={f.q} className="border-b-[1.5px] border-ink">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-[26px] text-left font-display text-[20px] leading-[1.2] font-bold tracking-[-0.02em] md:text-2xl"
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-[rotate,background-color] duration-300 ease-out-expo",
                        isOpen ? "rotate-45 bg-tomato text-ink" : "shadow-[inset_0_0_0_1.5px_var(--color-ink)] group-hover:bg-ink group-hover:text-white",
                      )}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="a"
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.45, ease: easeOutExpo }}
                    >
                      <p className="pr-0 pb-7 text-lg text-ink-2 md:pr-16">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
