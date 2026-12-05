import { Fragment } from "react";
import { clients } from "@/content/site-content";
import { Marquee } from "@/components/ui/Marquee";

/** Ink band tilted −1.2° with the client names looping (32s, pauses on hover). */
export function ClientMarquee() {
  return (
    <section aria-label="Clients" className="-mx-5 -rotate-[1.2deg] bg-ink py-5 text-white md:py-[26px]">
      <h2 className="sr-only">Clients include</h2>
      <Marquee speed={32}>
        {clients.map((name) => (
          <Fragment key={name}>
            <span className="font-display text-[32px] leading-none font-extrabold tracking-[-0.02em] md:text-[44px]">{name}</span>
            <span aria-hidden="true" className="serif-accent text-[32px] leading-none text-sun md:text-[44px]">
              ✺
            </span>
          </Fragment>
        ))}
      </Marquee>
    </section>
  );
}
