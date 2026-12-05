import Link from "next/link";
import { about } from "@/content/site-content";
import { Chip } from "@/components/ui/Chip";
import { Photo } from "@/components/ui/Photo";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { cn } from "@/lib/utils";

/**
 * "The people behind it": 8 portraits. On hover the portrait tilts slightly and a role chip slides up over it.
 * The role is always printed under the name too, so touch and screen-reader users lose nothing.
 */
export function Team() {
  const { before, accent } = about.teamHeading;
  return (
    <section className="py-24 md:py-[140px]">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <SplitHeadline as="h2" trigger="view" className="text-xl-display" text={[before, { text: accent, accent: "serif", color: "cobalt" }]} />
          <Link
            href="#hiring"
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat text-lg font-semibold transition-[background-size] duration-350 hover:bg-[length:100%_2px]"
          >
            {about.hiring} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <RevealGroup as="ul" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {about.team.map((person, i) => (
            <RevealItem as="li" key={person.name} className="group">
              <div
                className={cn(
                  "relative h-[320px] transition-[translate,rotate] duration-450 ease-out-expo lg:h-[340px]",
                  "motion-safe:group-hover:-translate-y-1.5",
                  i % 2 === 0 ? "motion-safe:group-hover:-rotate-[1.5deg]" : "motion-safe:group-hover:rotate-[1.5deg]",
                )}
              >
                <Photo color={person.color} caption={`Portrait, ${person.name}`} height="100%" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[60px] left-4 translate-y-4 opacity-0 transition-[translate,opacity] duration-350 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Chip variant="white" dot="tomato">
                    {person.role}
                  </Chip>
                </div>
              </div>
              <h3 className="mt-4 text-[26px]">{person.name}</h3>
              <p className="text-base text-ink-2">{person.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
