import { contact, site } from "@/content/site-content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

const underline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat font-semibold transition-[background-size] duration-350 hover:bg-[length:100%_2px]";

/** Beside the form: the ink "first call" card for Jonas and the sunflower wedding note. */
export function ContactAside() {
  const jonas = contact.firstCall;
  return (
    <aside aria-label="Who you'll talk to" className="flex flex-col gap-5">
      <Reveal delay={0.2}>
        <div className="flex flex-col gap-[18px] rounded-[32px] bg-ink p-8 text-white">
          <div className="size-[88px]">
            <Photo color="cobalt" caption={`Portrait, ${jonas.name}`} height="100%" rounded="pill" showCaption={false} reveal={false} />
          </div>
          <div>
            <p className="kicker text-sun">{contact.firstCallKicker}</p>
            <h2 className="mt-2 text-[32px]">{jonas.name}</h2>
            <p className="text-night-text">{jonas.role}</p>
          </div>
          <blockquote className="text-base text-night-text">
            <p>“{jonas.quote}”</p>
          </blockquote>
          <a href={`mailto:${site.email}`} className={`${underline} self-start text-lg text-sun`}>
            {site.email}
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.3}>
        <div className="rounded-[32px] bg-sun p-7 text-ink">
          <p className="kicker">{contact.wedding.kicker}</p>
          <p className="mt-2.5 font-display text-2xl leading-[1.1] font-bold tracking-[-0.02em]">{contact.weddingCall}</p>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(contact.wedding.subject)}`} className={`${underline} mt-3.5 inline-block`}>
            {contact.wedding.link} <span aria-hidden="true">→</span>
          </a>
        </div>
      </Reveal>
    </aside>
  );
}
