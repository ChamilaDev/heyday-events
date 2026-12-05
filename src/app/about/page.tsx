import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { HiringBand } from "@/components/sections/about/HiringBand";
import { Studios } from "@/components/sections/about/Studios";
import { Team } from "@/components/sections/about/Team";
import { Timeline } from "@/components/sections/about/Timeline";
import { Values } from "@/components/sections/about/Values";

export const metadata: Metadata = {
  title: "About — Heyday",
  description: "64 people across London, Lisbon and Dubai who live for the night before. Our history, our values and the crew behind every Heyday.",
};

export default function AboutPage() {
  return (
    <main id="main" className="overflow-x-clip">
      <AboutHero />
      <Timeline />
      <Values />
      <Team />
      <Studios />
      <HiringBand />
    </main>
  );
}
