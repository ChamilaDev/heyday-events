import type { caseStudy as CaseStudyData } from "@/content/site-content";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

const lift = "transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2";

/** Offset mosaic: a tall photo (5 cols) and a 7-col stack that sits lower, each photo wiping in as it appears. */
export function Gallery({ photos }: { photos: (typeof CaseStudyData)["gallery"] }) {
  const [tall, wide, a, b] = photos;
  return (
    <section aria-label="Gallery" className="pb-20 md:pb-[120px]">
      <div className="wrap grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className={cn("h-[360px] md:h-[480px] lg:col-span-5 lg:h-[560px]", lift, "motion-safe:hover:-rotate-[0.6deg]")}>
          <Photo color={tall.color} caption={tall.caption} height="100%" />
        </div>
        <div className="grid grid-cols-1 gap-5 lg:col-span-7 lg:mt-16">
          <div className={cn("h-[240px] md:h-[270px]", lift, "motion-safe:hover:rotate-[0.8deg]")}>
            <Photo color={wide.color} caption={wide.caption} height="100%" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[a, b].map((p, i) => (
              <div key={p.caption} className={cn("h-[240px] md:h-[270px]", lift, i ? "motion-safe:hover:rotate-[0.8deg]" : "motion-safe:hover:-rotate-[0.6deg]")}>
                <Photo color={p.color} caption={p.caption} height="100%" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
