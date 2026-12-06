import type { Metadata } from "next";
import { contact } from "@/content/site-content";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { HeroFade } from "@/components/sections/HeroFade";
import { ContactAside } from "@/components/sections/contact/ContactAside";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { StudioCards } from "@/components/sections/contact/StudioCards";

export const metadata: Metadata = {
  title: "Contact — Heyday",
  description: "Tell us the plan. Jonas will call you within one working day with honest questions and an honest budget range.",
};

export default function ContactPage() {
  const { line1, line2, accent } = contact.heading;
  return (
    <main id="main" className="overflow-x-clip">
      <section className="pt-10 pb-24 md:pt-14 md:pb-[140px]">
        <div className="wrap">
          <HeroFade>
            <p className="kicker mb-7">{contact.kicker}</p>
          </HeroFade>
          <SplitHeadline as="h1" className="text-mega" text={[`${line1}\n${line2}`, { text: accent, accent: "serif", color: "tomato" }]} />
          <div className="mt-12 grid grid-cols-1 items-start gap-14 md:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroFade>
                <ContactForm />
              </HeroFade>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <ContactAside />
            </div>
          </div>
        </div>
      </section>
      <StudioCards />
    </main>
  );
}
