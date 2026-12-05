import { about, studios } from "@/content/site-content";
import { Photo } from "@/components/ui/Photo";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";

/** "Three studios, one crew": outlined cards with an inset photo, city and focus. */
export function Studios() {
  const { before, accent } = about.studiosHeading;
  return (
    <section className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <SplitHeadline as="h2" trigger="view" className="text-lg-display mb-10" text={[before, { text: accent, accent: "serif" }]} />
        <RevealGroup as="ul" className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {studios.map((s, i) => {
            const [role, region] = s.focus.split(" · ");
            return (
              <RevealItem
                as="li"
                key={s.city}
                className={cn(
                  "rounded-card px-3.5 pt-3.5 pb-6 shadow-[inset_0_0_0_1.5px_var(--color-ink)]",
                  "transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2",
                  i % 2 === 0 ? "motion-safe:hover:-rotate-[0.6deg]" : "motion-safe:hover:rotate-[0.8deg]",
                )}
              >
                <Photo color={s.color} caption={s.photo} height={260} rounded="inner" />
                <h3 className="mx-2.5 mt-5 text-[32px]">{s.city}</h3>
                <p className="mx-2.5 mt-1.5 text-base text-ink-2">
                  {role} · {s.team} people · {region}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
