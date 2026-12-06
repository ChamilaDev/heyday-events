import { featuredPost, journalPage } from "@/content/site-content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "28 Nov 2026" → "2026-11-28", without Date parsing (which depends on the machine's timezone). */
function toIsoDate(display: string) {
  const [d, mon, y] = display.split(" ");
  const m = MONTHS.indexOf(mon) + 1;
  return `${y}-${String(m).padStart(2, "0")}-${d.padStart(2, "0")}`;
}

/** Ink featured-article card: big photo (7 cols), then category · read time, title, excerpt and author. */
export function FeaturedPost() {
  const p = featuredPost;
  return (
    <section aria-label={journalPage.featuredLabel} className="pb-16 md:pb-24">
      <div className="wrap">
        <Reveal>
          <article className="group grid grid-cols-1 items-center gap-6 rounded-[40px] bg-ink p-4 text-white transition-[translate,rotate] duration-450 ease-out-expo motion-safe:hover:-translate-y-2 motion-safe:hover:-rotate-[0.4deg] md:p-5 lg:grid-cols-12 lg:gap-10">
            <div className="h-[280px] overflow-hidden rounded-card md:h-[380px] lg:col-span-7 lg:h-[460px]">
              <Photo
                color="tomato"
                caption={p.photo}
                height="100%"
                className="transition-[scale] duration-[1.2s] ease-out-expo motion-safe:group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col gap-[18px] px-3 pb-5 lg:col-span-5 lg:py-5 lg:pr-7 lg:pl-0">
              <p className="kicker text-sun">
                {journalPage.featuredLabel} · {p.category} · {p.read}
              </p>
              <h2 className="text-[clamp(32px,3.6vw,56px)]">{p.title}</h2>
              <p className="text-night-text">{p.excerpt}</p>
              <div className="mt-2 flex items-center gap-3">
                <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-mint font-bold text-ink">
                  {p.initials}
                </span>
                <p>
                  <b className="block">{p.author}</b>
                  <span className="text-[15px] text-night-text">
                    {p.authorRole} · <time dateTime={toIsoDate(p.date)}>{p.date}</time>
                  </span>
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
