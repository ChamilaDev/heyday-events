import { addOns, engagementNote, engagements, servicesPage } from "@/content/site-content";
import { Chip } from "@/components/ui/Chip";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";

/** Ink band: three engagement cards (Full production featured in sunflower and raised) + add-ons marquee. */
export function Engagements() {
  const { before, accent } = servicesPage.engagementsHeading;
  return (
    <section className="mx-4 overflow-hidden rounded-band bg-ink py-20 text-white md:py-[120px]">
      <div className="wrap">
        <SplitHeadline as="h2" trigger="view" className="text-xl-display mb-5" text={[before, { text: accent, accent: "serif", color: "sun" }]} />
        <Reveal>
          <p className="text-lead mb-12 max-w-[620px] !text-night-text md:mb-14">{engagementNote}</p>
        </Reveal>

        <RevealGroup as="ul" className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch md:pt-4">
          {engagements.map((e) => (
            <RevealItem as="li" key={e.title} className="flex">
              <div
                className={cn(
                  "flex w-full flex-col gap-4 rounded-card p-8 transition-[translate,rotate] duration-450 ease-out-expo",
                  e.featured
                    ? "bg-sun text-ink shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] md:-translate-y-4 motion-safe:hover:md:-translate-y-6 motion-safe:hover:-rotate-[0.6deg]"
                    : "shadow-[inset_0_0_0_1.5px_var(--color-night-line)] motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-[0.8deg]",
                )}
              >
                <p className={cn("kicker", !e.featured && "text-night-text")}>{e.kicker}</p>
                <h3 className="text-[32px] md:text-[36px]">{e.title}</h3>
                <p className={cn("text-base", !e.featured && "text-night-text")}>{e.text}</p>
                <p className="mt-auto pt-2 font-display text-[22px] font-bold tracking-[-0.02em]">{e.price}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-16 md:mt-[72px]">
          <p className="kicker mb-5 text-sun">{servicesPage.addOnsKicker}</p>
        </div>
      </div>
      <Marquee speed={48} gap={12} label={servicesPage.addOnsKicker}>
        {addOns.map((a) => (
          <Chip key={a} variant="night" dot="tomato" className="!h-14 !px-6 !text-lg">
            {a}
          </Chip>
        ))}
      </Marquee>
    </section>
  );
}
