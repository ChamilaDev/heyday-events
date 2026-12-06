import { contact, studios, type BrandColor } from "@/content/site-content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { bgColor, cn } from "@/lib/utils";

const onDark: BrandColor[] = ["cobalt", "ink"];

/** Three studio cards in their brand colours with address, phone and team size. */
export function StudioCards() {
  return (
    <section className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <SplitHeadline
          as="h2"
          trigger="view"
          className="text-lg-display mb-10"
          text={[contact.studiosHeading.before, { text: contact.studiosHeading.accent, accent: "serif" }]}
        />
        <RevealGroup as="ul" className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {studios.map((s, i) => {
            const dark = onDark.includes(s.color);
            return (
              <RevealItem
                as="li"
                key={s.city}
                className={cn(
                  "flex min-h-[280px] flex-col justify-between gap-8 rounded-card p-7 transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2",
                  i % 2 === 0 ? "motion-safe:hover:-rotate-[0.6deg]" : "motion-safe:hover:rotate-[0.8deg]",
                  bgColor[s.color],
                  dark ? "text-white" : "text-ink",
                )}
              >
                <div>
                  <p className="kicker">{s.team} people</p>
                  <h3 className="mt-3 text-[40px]">{s.city}</h3>
                  <p className="mt-2 text-base">{s.focus}</p>
                </div>
                <div className="text-base">
                  <address className="not-italic">
                    {s.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="mt-3 inline-block font-display text-2xl font-bold tracking-[-0.02em] underline-offset-4 hover:underline">
                    {s.phone}
                  </a>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
