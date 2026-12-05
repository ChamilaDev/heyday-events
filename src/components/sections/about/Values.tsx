import { about, type BrandColor } from "@/content/site-content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { bgColor, cn } from "@/lib/utils";

const onDark: BrandColor[] = ["cobalt", "ink"];

/** Ink band: "Four things we won't compromise on" with four colour cards (stagger in, lift + tilt on hover). */
export function Values() {
  const { before, accent, after } = about.valuesHeading;
  return (
    <section className="mx-4 rounded-band bg-ink py-20 text-white md:py-[130px]">
      <div className="wrap">
        <SplitHeadline
          as="h2"
          trigger="view"
          className="text-xl-display mb-12 md:mb-16"
          text={[before, { text: accent, accent: "serif", color: "sun" }, after]}
        />
        <RevealGroup as="ul" className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {about.values.map((v, i) => (
            <RevealItem
              as="li"
              key={v.no}
              className={cn(
                "flex min-h-[240px] flex-col justify-between gap-8 rounded-card p-7 md:min-h-[260px] md:p-9",
                "transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2",
                i === 1 || i === 2 ? "motion-safe:hover:rotate-[0.8deg]" : "motion-safe:hover:-rotate-[0.6deg]",
                bgColor[v.color],
                onDark.includes(v.color) ? "text-white" : "text-ink",
              )}
            >
              <span className="kicker">{v.no}</span>
              <div>
                <h3 className="text-[32px] md:text-[40px]">{v.title}</h3>
                <p className="mt-3 max-w-[460px]">{v.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
