import { home, type BrandColor } from "@/content/site-content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";
import { StepNumber } from "./ProcessStep";

// Sunflower is too light as text on paper, so step 03 uses sun-deep.
const numberColor: Record<BrandColor, string> = {
  tomato: "text-tomato",
  cobalt: "text-cobalt",
  sun: "text-sun-deep",
  mint: "text-ink",
  blush: "text-ink",
  ink: "text-ink",
};

// 1 column → 2×2 → 4 across, with 1.5px ink rules between steps at each size.
const cell = [
  "md:pr-7",
  "border-t-[1.5px] md:border-t-0 md:border-l-[1.5px] md:px-7 lg:px-7",
  "border-t-[1.5px] md:pr-7 lg:border-t-0 lg:border-l-[1.5px] lg:px-7",
  "border-t-[1.5px] md:border-l-[1.5px] md:px-7 lg:border-t-0 lg:pr-0",
];

/** "How a Heyday happens": four steps that stagger in 120ms apart, each number sliding in from the left. */
export function Process() {
  return (
    <section className="py-24 md:py-[140px]">
      <div className="wrap">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:gap-8">
          <SplitHeadline
            as="h2"
            trigger="view"
            className="text-xl-display max-w-[760px]"
            text={[home.processHeading.text, { text: home.processHeading.accent, accent: "serif", color: "tomato" }]}
          />
          <Reveal>
            <p className="text-lead max-w-[400px]">{home.processIntro}</p>
          </Reveal>
        </div>

        <RevealGroup as="ol" step={0.12} className="grid grid-cols-1 border-t-[1.5px] border-ink md:grid-cols-2 lg:grid-cols-4">
          {home.process.map((step, i) => (
            <RevealItem as="li" key={step.no} className={cn("border-ink pt-7 pb-8 lg:pb-0", cell[i])}>
              <StepNumber className={cn("font-display text-[72px] leading-none font-extrabold", numberColor[step.color])}>{step.no}</StepNumber>
              <h3 className="mt-[18px] text-[28px]">{step.title}</h3>
              <p className="mt-2.5 text-base text-ink-2">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
