import type { Metadata } from "next";
import { BrandsBand } from "@/components/sections/work/BrandsBand";
import { WorkGrid } from "@/components/sections/work/WorkGrid";
import { WorkHero } from "@/components/sections/work/WorkHero";

export const metadata: Metadata = {
  title: "Work — Heyday",
  description: "Selected events from 2019 to 2026: summits, launches, weddings and festivals from a 90-guest dinner to an 18,000-person weekend.",
};

export default function WorkPage() {
  return (
    <main id="main" className="overflow-x-clip">
      <WorkHero />
      <WorkGrid />
      <BrandsBand />
    </main>
  );
}
