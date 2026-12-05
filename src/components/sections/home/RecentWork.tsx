import Link from "next/link";
import { home, projects, type BrandColor } from "@/content/site-content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";

const bySlug = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

type TileProps = {
  slug: string;
  caption: string;
  label: string;
  text?: string;
  /** Tailwind height classes for the photo frame. */
  heightClass: string;
  titleClass: string;
  color: BrandColor;
};

/** Work tile: the photo scales 1.04 inside its rounded frame and the title shifts 4px right on hover. */
function Tile({ slug, caption, label, text, heightClass, titleClass, color }: TileProps) {
  const project = bySlug(slug);
  const href = project.hasCaseStudy ? `/work/${project.slug}` : "/work";
  return (
    <Link href={href} className="group flex flex-col gap-4 rounded-card md:gap-[18px]">
      <div className={cn("overflow-hidden rounded-card", heightClass)}>
        <Photo
          color={color}
          caption={caption}
          height="100%"
          className="transition-[scale] duration-[1.2s] ease-out-expo motion-safe:group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className={cn("transition-[translate] duration-350 ease-out-expo motion-safe:group-hover:translate-x-1", titleClass)}>{project.title}</h3>
        <span className="kicker">{label}</span>
      </div>
      {text && <p className="text-ink-2">{text}</p>}
    </Link>
  );
}

/** "Recent noise": a big Nordlys tile (7 cols) linking to the case study and two staggered tiles. */
export function RecentWork() {
  const { heading, accent, all, featured, tiles } = home.recent;
  const [saltwater, amara] = tiles;
  return (
    <section className="pb-24 md:pb-[140px]">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <SplitHeadline as="h2" trigger="view" className="text-xl-display" text={[heading, { text: accent, accent: "serif" }]} />
          <Link
            href={all.href}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat text-lg font-semibold transition-[background-size] duration-350 hover:bg-[length:100%_2px]"
          >
            {all.label} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7">
            <Tile
              {...featured}
              color="cobalt"
              heightClass="h-[380px] md:h-[520px] lg:h-[640px]"
              titleClass="text-[32px] md:text-[40px]"
            />
          </Reveal>
          <div className="flex flex-col gap-12 md:grid md:grid-cols-2 md:gap-6 lg:col-span-5 lg:flex lg:gap-10 lg:pt-[120px]">
            <Reveal delay={0.1}>
              <Tile {...saltwater} color="tomato" heightClass="h-[300px] lg:h-[360px]" titleClass="text-[28px] md:text-[32px]" />
            </Reveal>
            <Reveal delay={0.2}>
              <Tile {...amara} color="sun" heightClass="h-[300px] lg:h-[280px]" titleClass="text-[28px] md:text-[32px]" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
