import { moreClients, workPage } from "@/content/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { Sticker } from "@/components/ui/Sticker";

/** Sunflower band listing clients, with the ink "94% BOOK AGAIN" sticker. */
export function BrandsBand() {
  return (
    <section className="pb-24 md:pb-[120px]">
      <div className="wrap">
        <Reveal className="grid grid-cols-1 items-center gap-8 rounded-band bg-sun p-[clamp(32px,6vw,88px)] text-ink lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="kicker">{workPage.brands.kicker}</p>
            <p className="mt-[18px] font-display text-[clamp(28px,3.4vw,52px)] leading-[1.08] font-extrabold tracking-[-0.03em]">{moreClients}</p>
          </div>
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <Sticker variant="ink" text={workPage.brands.sticker} size={200} pop={false} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
