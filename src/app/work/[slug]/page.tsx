import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudy, projects } from "@/content/site-content";
import { Brief } from "@/components/sections/case-study/Brief";
import { CaseHero } from "@/components/sections/case-study/CaseHero";
import { Facts } from "@/components/sections/case-study/Facts";
import { Gallery } from "@/components/sections/case-study/Gallery";
import { NextProject } from "@/components/sections/case-study/NextProject";
import { Results } from "@/components/sections/case-study/Results";
import { Worlds } from "@/components/sections/case-study/Worlds";

type Props = { params: Promise<{ slug: string }> };

// Only projects with a written case study get a page; every other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.hasCaseStudy).map(({ slug }) => ({ slug }));
}

/** The case study content for a slug. There is one written case study so far. */
function getCaseStudy(slug: string) {
  return slug === caseStudy.slug ? caseStudy : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Work — Heyday" };
  return { title: `${study.title} ${study.year} — Heyday`, description: study.lead };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <main id="main" className="overflow-x-clip">
      <CaseHero study={study} />
      <Facts facts={study.facts} />
      <Brief study={study} />
      <Gallery photos={study.gallery} />
      <Worlds study={study} />
      <Results study={study} />
      <NextProject study={study} />
    </main>
  );
}
