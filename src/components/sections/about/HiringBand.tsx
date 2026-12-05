import { about } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Sticker } from "@/components/ui/Sticker";

/** Sunflower hiring band with a spinning ink sticker. Target of the "We're hiring 4 roles" link. */
export function HiringBand() {
  const { kicker, heading, accent, text, cta, sticker } = about.hiringBand;
  return (
    <section id="hiring" className="mx-4 mb-24 scroll-mt-28 md:mb-[140px]">
      <Reveal className="overflow-hidden rounded-band bg-sun py-16 text-ink md:py-[110px]">
        <div className="wrap flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="kicker mb-6">{kicker}</p>
            <SplitHeadline as="h2" trigger="view" className="text-xl-display" text={[heading, { text: accent, accent: "serif" }]} />
          </div>
          <div className="flex max-w-[440px] flex-col items-start gap-7">
            {/* In the flow (not absolute) so it never sits on top of the copy. */}
            <div className="hidden self-end lg:block">
              <Sticker variant="ink" text={sticker} size={128} pop={false} />
            </div>
            <p className="text-lead text-ink">{text}</p>
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
