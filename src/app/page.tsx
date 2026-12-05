import { ClientMarquee } from "@/components/sections/home/ClientMarquee";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { NumbersBand } from "@/components/sections/home/NumbersBand";
import { Process } from "@/components/sections/home/Process";
import { Quote } from "@/components/sections/home/Quote";
import { RecentWork } from "@/components/sections/home/RecentWork";
import { ServiceCards } from "@/components/sections/home/ServiceCards";
import { Statement } from "@/components/sections/home/Statement";

export default function HomePage() {
  return (
    <main id="main" className="overflow-x-clip">
      <HomeHero />
      <ClientMarquee />
      <Statement />
      <ServiceCards />
      <RecentWork />
      <NumbersBand />
      <Process />
      <Quote />
    </main>
  );
}
