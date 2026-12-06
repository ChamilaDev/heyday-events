import type { Metadata } from "next";
import { FeaturedPost } from "@/components/sections/journal/FeaturedPost";
import { JournalHero } from "@/components/sections/journal/JournalHero";
import { NewsletterBand } from "@/components/sections/journal/NewsletterBand";
import { PostGrid } from "@/components/sections/journal/PostGrid";

export const metadata: Metadata = {
  title: "Journal — Heyday",
  description: "Notes from backstage: venues, production, festivals and the occasional disaster story from the Heyday crew.",
};

export default function JournalPage() {
  return (
    <main id="main" className="overflow-x-clip">
      <JournalHero />
      <FeaturedPost />
      <PostGrid />
      <NewsletterBand />
    </main>
  );
}
