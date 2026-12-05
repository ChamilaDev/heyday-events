import Link from "next/link";
import { home, type BrandColor } from "@/content/site-content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { bgColor, cn } from "@/lib/utils";

const onDark: BrandColor[] = ["cobalt", "ink"];

function ArrowUpRight() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="transition-transform duration-350 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

/** Four colour cards. They rise in 80ms apart; hover lifts 8px with an alternating tilt. */
export function ServiceCards() {
  return (
    <section aria-label="What we plan" className="pb-24 md:pb-[140px]">
      <RevealGroup as="ul" className="wrap grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {home.serviceCards.map((card, i) => {
          const dark = onDark.includes(card.color);
          return (
            <RevealItem as="li" key={card.no}>
              <Link
                href="/services"
                className={cn(
                  "group flex h-full min-h-[320px] flex-col rounded-card p-7 lg:min-h-[420px]",
                  "transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2",
                  i % 2 === 0 ? "motion-safe:hover:-rotate-[0.6deg]" : "motion-safe:hover:rotate-[0.8deg]",
                  bgColor[card.color],
                  dark ? "text-white" : "text-ink",
                )}
              >
                <span className={cn("kicker", card.color === "ink" && "text-sun")}>{card.no}</span>
                <h3 className="mt-[18px] text-[34px] xl:text-[38px]">{card.title}</h3>
                <p className="mt-3.5 text-base">{card.text}</p>
                <span className="mt-auto flex items-center justify-between pt-8 font-semibold">
                  {card.meta}
                  <ArrowUpRight />
                </span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
