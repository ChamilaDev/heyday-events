import { about } from "@/content/site-content";
import { Counter } from "@/components/ui/Counter";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";
import { AboutPhotos } from "./AboutPhotos";

/** "64 people who / live for the night before." + lead + stats + two tilted photos. */
export function AboutHero() {
  const { line1, line2, accent } = about.heroHeadline;
  return (
    <section className="pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="wrap">
        <HeroFade>
          <p className="kicker mb-7">{about.kicker}</p>
        </HeroFade>
        <SplitHeadline
          as="h1"
          className="text-xl-display max-w-[1180px]"
          text={[`${line1}\n${line2}`, { text: accent, accent: "serif", color: "tomato" }]}
        />
        <HeroFade className="mt-10 flex flex-col justify-between gap-10 md:mt-12 md:flex-row md:items-end md:gap-12">
          <p className="text-lead max-w-[620px]">{about.lead}</p>
          <dl className="flex gap-10">
            {about.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-[15px]">{s.label}</dt>
                <dd>
                  <Counter value={Number(s.value)} className="font-display text-[64px] leading-[0.9] font-extrabold tracking-[-0.04em]" />
                </dd>
              </div>
            ))}
          </dl>
        </HeroFade>
      </div>
      <div className="wrap mt-12 md:mt-16">
        <AboutPhotos />
      </div>
    </section>
  );
}
