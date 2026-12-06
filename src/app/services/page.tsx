import type { Metadata } from "next";
import { Engagements } from "@/components/sections/services/Engagements";
import { Faq } from "@/components/sections/services/Faq";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesList } from "@/components/sections/services/ServicesList";

export const metadata: Metadata = {
  title: "Services — Heyday",
  description: "Conferences, launches, galas, weddings, private celebrations and festivals, all with one producer and our own in-house crew.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="overflow-x-clip">
      <ServicesHero />
      <ServicesList />
      <Engagements />
      <Faq />
    </main>
  );
}
