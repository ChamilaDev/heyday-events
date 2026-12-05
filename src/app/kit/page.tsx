import type { Metadata } from "next";
import type { ReactNode } from "react";
import { clients, home, type BrandColor } from "@/content/site-content";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { StarMark } from "@/components/ui/StarMark";
import { Sticker } from "@/components/ui/Sticker";
import { bgColor, cn } from "@/lib/utils";
import { KitChips } from "./KitChips";

export const metadata: Metadata = {
  title: "Kit — Heyday",
  robots: { index: false, follow: false },
};

const colors: BrandColor[] = ["tomato", "cobalt", "sun", "mint", "blush", "ink"];

function Section({ title, note, children, className }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border-t-[1.5px] border-ink py-16", className)}>
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-md-display">{title}</h2>
        {note && <p className="max-w-xl text-[15px] text-ink-2">{note}</p>}
      </div>
      {children}
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="kicker mb-4 opacity-70">{children}</p>;
}

export default function KitPage() {
  return (
    <main id="main" className="wrap pb-32 pt-14">
      <header className="mb-16">
        <p className="kicker mb-6">Heyday · UI primitives</p>
        <SplitHeadline as="h1" className="text-mega" text={["The ", { text: "kit.", accent: "serif", color: "tomato" }]} />
        <p className="text-lead mt-6 max-w-2xl">
          Every primitive and variant on one page. Turn on reduced motion in your OS to check that everything is simply visible.
        </p>
      </header>

      <Section title="Button" note="Hover: lifts 2px, badge rotates −45°. Press: scales to 0.97. Link or button.">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Label>md · on paper</Label>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/contact">Plan an event</Button>
              <Button variant="tomato" href="/contact">Send the brief</Button>
              <Button variant="outline" href="/work">See our work</Button>
              <Button variant="outline" arrow>Outline with arrow</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <Label>lg · on paper</Label>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" href="/contact">Plan an event</Button>
              <Button size="lg" variant="tomato">Start a project</Button>
              <Button size="lg" variant="outline">See our work</Button>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-panel bg-ink p-8 text-white">
            <Label>on ink</Label>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="paper">Paper</Button>
              <Button variant="tomato">Tomato</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="paper" size="lg">Paper lg</Button>
            </div>
          </div>
          <div className="rounded-panel bg-tomato p-8 text-ink">
            <Label>on tomato</Label>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Ink</Button>
              <Button variant="paper">Paper</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Chip" note="Static tags, colour dots, counts, and filter toggles (aria-pressed). Hover fills ink.">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-8">
            <div>
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2.5">
                <Chip>Product summit</Chip>
                <Chip>Lisbon · June 2026</Chip>
                <Chip variant="white">White (on photos)</Chip>
              </div>
            </div>
            <div>
              <Label>With colour dot</Label>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((c) => (
                  <Chip key={c} dot={c}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <Label>Filters (click)</Label>
              <KitChips />
            </div>
          </div>
          <div className="rounded-panel bg-ink p-8 text-white">
            <Label>Night variant</Label>
            <div className="mb-8 flex flex-wrap gap-2.5">
              <Chip variant="night">Corporate</Chip>
              <Chip variant="night" dot="sun">Festivals</Chip>
              <Chip variant="white" dot="tomato">Case study soon</Chip>
            </div>
            <KitChips variant="night" />
          </div>
        </div>
      </Section>

      <Section title="Photo" note="Placeholder: brand colour, stripes, grain and caption chip. Reveals with a clip-path wipe on scroll. With src it becomes next/image.">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {colors.map((c, i) => (
            <Photo key={c} color={c} caption={`${c} · ${["4/3", "1/1", "3/4", "16/9", "4/5", "3/2"][i]}`} aspect={["4/3", "1/1", "3/4", "16/9", "4/5", "3/2"][i]} />
          ))}
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
          <div>
            <Label>rounded: card</Label>
            <Photo color="tomato" caption="28px radius" height={220} />
          </div>
          <div>
            <Label>rounded: panel</Label>
            <Photo color="cobalt" caption="36px radius" height={220} rounded="panel" />
          </div>
          <div>
            <Label>rounded: band</Label>
            <Photo color="sun" caption="48px radius" height={220} rounded="band" />
          </div>
          <div>
            <Label>rounded: none · no reveal</Label>
            <Photo color="mint" caption="Square, static" height={220} rounded="none" reveal={false} />
          </div>
        </div>
        <div className="mt-10">
          <Label>rounded: pill</Label>
          <Photo color="blush" caption="Inline pill shape" height={120} rounded="pill" className="max-w-sm" />
        </div>
      </Section>

      <Section title="StarMark" note="Fills with currentColor. Optional spin (12s per turn by default).">
        <div className="flex flex-wrap items-end gap-8">
          {colors.map((c) => (
            <div key={c} className="flex flex-col items-center gap-3">
              <StarMark color={c} size={56} />
              <span className="text-[13px] text-ink-3">{c}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-3">
            <StarMark size={24} />
            <span className="text-[13px] text-ink-3">24px</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <StarMark size={96} spin />
            <span className="text-[13px] text-ink-3">spin 12s</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <StarMark size={96} color="cobalt" spin={4} />
            <span className="text-[13px] text-ink-3">spin 4s</span>
          </div>
        </div>
      </Section>

      <Section title="Sticker" note="Text on a circular path spins 20s/turn; the star stays still. Pops in on load.">
        <div className="flex flex-wrap items-center gap-10">
          <Sticker />
          <Sticker variant="ink" />
          <Sticker variant="ink" text="94% BOOK AGAIN · 94% BOOK AGAIN · " size={136} />
          <Sticker size={112} pop={false} />
        </div>
      </Section>

      <Section title="Marquee" note="Two copies for a seamless loop. Pauses on hover; static under reduced motion.">
        <div className="space-y-6">
          <div className="-rotate-[1.2deg] rounded-card bg-ink py-7 text-white">
            <Marquee label="Clients">
              {clients.map((c) => (
                <span key={c} className="flex items-center gap-12 font-display text-[clamp(32px,4vw,56px)] font-extrabold tracking-[-0.035em]">
                  {c}
                  <span aria-hidden="true" className="serif-accent text-sun">✺</span>
                </span>
              ))}
            </Marquee>
          </div>
          <div className="rounded-card bg-sun py-5">
            <Marquee speed={48} direction="right" gap={12}>
              {["Venue finding", "Set & spatial design", "Sound, light & video", "Guest app & RSVPs", "Travel & hotels"].map((a) => (
                <Chip key={a}>{a}</Chip>
              ))}
            </Marquee>
          </div>
          <Marquee speed={20} pauseOnHover={false} gap={32}>
            {["fast", "no pause", "on paper"].map((w) => (
              <span key={w} className="flex items-center gap-8 font-display text-4xl font-extrabold">
                {w}
                <span aria-hidden="true" className="text-tomato">●</span>
              </span>
            ))}
          </Marquee>
        </div>
      </Section>

      <Section title="SplitHeadline" note="Words rise from behind a mask, 80ms apart. Serif-italic accents, sunflower highlight and inline pill.">
        <div className="space-y-12">
          <div>
            <Label>Hero (load) with pill</Label>
            <SplitHeadline
              as="h2"
              className="text-mega"
              text={["We make", { pill: "tomato" }, "\nrooms", { text: "roar.", accent: "serif", color: "cobalt" }]}
            />
          </div>
          <div>
            <Label>Section (on view) with all accents</Label>
            <SplitHeadline
              as="h2"
              trigger="view"
              className="text-lg-display max-w-5xl"
              text={home.statement.flatMap((s) => [
                s.text,
                s.style === "sun-highlight"
                  ? { text: s.accent, accent: "highlight" as const }
                  : { text: s.accent, accent: "serif" as const, color: s.style === "serif-tomato" ? ("tomato" as const) : ("cobalt" as const) },
              ])}
            />
          </div>
        </div>
      </Section>

      <Section title="Reveal" note="Fades and rises 40px when 25% visible, once. RevealGroup staggers its items 80ms.">
        <Reveal>
          <p className="text-lead max-w-2xl">This paragraph is a single Reveal. Scroll it in to see it rise.</p>
        </Reveal>
        <RevealGroup className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
          {home.serviceCards.map((card) => (
            <RevealItem key={card.no} className={cn("flex min-h-64 flex-col justify-between rounded-card p-7", bgColor[card.color], card.color === "ink" || card.color === "cobalt" ? "text-white" : "text-ink")}>
              <span className="kicker">{card.no}</span>
              <h3 className="text-[28px]">{card.title}</h3>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section title="Counter" note="Counts up from 0 over 1.6s when in view. Suffix stays static.">
        <div className="grid grid-cols-2 gap-8 rounded-band bg-cobalt p-10 text-white md:grid-cols-4 md:p-14">
          {home.numbers.map((n) => (
            <div key={n.label}>
              <Counter
                value={n.value}
                decimals={n.decimals ?? 0}
                suffix={n.suffix}
                className={cn("block font-display text-[clamp(56px,7vw,112px)] font-extrabold leading-none tracking-[-0.04em]", n.highlight && "text-sun")}
              />
              <p className="mt-3 text-[15px]">{n.label}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
