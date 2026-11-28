"use client";

import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import { getFeaturedProjects } from "@/src/features/shared/lib/portfolio-data";
import { AboutCard } from "./components/about-card";
import { CareerLog } from "./components/career-log";
import { FeaturedCase } from "./components/featured-case";
import { HeroTerminal } from "./components/hero-terminal";
import { ProjectsArchive } from "./components/projects-archive";
import { SectionPrompt } from "./components/section-prompt";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { StackGrid } from "./components/stack-grid";

export function PortfolioPage() {
  const dictionary = useDictionary();
  const featured = getFeaturedProjects();

  return (
    <div className="min-h-dvh bg-surface-container text-on-surface">
      <SiteHeader />
      <main className="w-full bg-surface-container pt-[5.5rem] md:pt-14">
        <div className="mx-auto min-h-[calc(100vh-3.5rem)] max-w-[1120px] px-4 md:px-8">
          <div className="flex w-full flex-col gap-8 pb-10 md:gap-10">
            <HeroTerminal />

            <section
              id="trabajo"
              className="w-full scroll-mt-28 space-y-4 md:scroll-mt-20 md:space-y-6"
              aria-labelledby="work-heading"
            >
              <div className="space-y-1">
                <SectionPrompt
                  path={dictionary.sections.workPrompt}
                  branch={dictionary.sections.workBranch}
                  checked
                />
                <h2 id="work-heading" className="sr-only">
                  {dictionary.sections.workPrompt}
                </h2>
                <p className="max-w-[70ch] font-sans text-xs leading-relaxed text-on-surface-variant md:text-lg md:text-on-surface">
                  {dictionary.sections.workIntro}
                </p>
              </div>

              <div className="space-y-6 md:space-y-10">
                {featured.map((project) => (
                  <FeaturedCase key={project.slug} project={project} />
                ))}
              </div>
            </section>

            <ProjectsArchive />
            <CareerLog />
            <StackGrid />
            <AboutCard />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
