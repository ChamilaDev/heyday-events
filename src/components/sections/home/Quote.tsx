import { home } from "@/content/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { StarMark } from "@/components/ui/StarMark";

/** Tomato quote band with a floating ink star. The band rises in, then the quote and the attribution follow. */
export function Quote() {
  const { text, name, role, initials } = home.quote;
  return (
    <section className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <Reveal>
          <figure className="relative overflow-hidden rounded-band bg-tomato p-[clamp(32px,6vw,96px)] text-ink">
            <StarMark color="ink" size={120} className="animate-float absolute top-14 right-16 hidden md:block" />
            <blockquote className="serif-accent max-w-[1000px] text-[clamp(34px,4.6vw,68px)] leading-[1.04] md:pr-36 lg:pr-24">
              <Reveal as="p" delay={0.15}>
                “{text}”
              </Reveal>
            </blockquote>
            <figcaption className="mt-10">
              <Reveal delay={0.3} className="flex items-center gap-4">
                <span aria-hidden="true" className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-sun">
                  {initials}
                </span>
                <span>
                  <b className="block text-lg">{name}</b>
                  <span>{role}</span>
                </span>
              </Reveal>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
