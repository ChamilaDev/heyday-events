import { home } from "@/content/site-content";
import { Counter } from "@/components/ui/Counter";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Cobalt band, 48px radius, inset 16px: four giant numbers that count up from 0, one in sunflower. */
export function NumbersBand() {
  return (
    <section aria-label="Heyday in numbers" className="mx-4 rounded-band bg-cobalt py-20 text-white md:py-[110px]">
      <RevealGroup as="ul" className="wrap grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {home.numbers.map((n) => (
          <RevealItem as="li" key={n.label}>
            <Counter
              value={n.value}
              decimals={n.decimals ?? 0}
              suffix={n.suffix}
              className={cn(
                "block font-display text-[clamp(64px,7vw,112px)] leading-[0.9] font-extrabold tracking-[-0.04em]",
                n.highlight && "text-sun",
              )}
            />
            <p className="mt-3.5 text-lg">{n.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
