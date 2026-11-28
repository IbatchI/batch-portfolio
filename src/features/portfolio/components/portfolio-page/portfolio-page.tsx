import type { Locale } from "@/src/features/shared/lib/get-preferred-locale";
import { getFeaturedProjects } from "@/src/features/shared/lib/portfolio-data";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { AboutCard } from "./components/about-card";
import { CareerLog } from "./components/career-log";
import { FeaturedCase } from "./components/featured-case";
import { HeroTerminal } from "./components/hero-terminal";
import { ProjectsArchive } from "./components/projects-archive";
import { SectionPrompt } from "./components/section-prompt";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { StackGrid } from "./components/stack-grid";

type PortfolioPageProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function PortfolioPage({ locale, dictionary }: PortfolioPageProps) {
  const featured = getFeaturedProjects();

  return (
    <div className="min-h-dvh bg-surface-container text-on-surface">
      <a
        href="#contenido"
        className="sr-only z-[60] rounded bg-primary px-4 py-2 font-mono text-sm font-semibold text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {dictionary.nav.skipToContent}
      </a>
      <SiteHeader locale={locale} nav={dictionary.nav} />
      <main
        id="contenido"
        tabIndex={-1}
        className="w-full bg-surface-container pt-24 outline-none md:pt-14"
      >
        <div className="mx-auto min-h-[calc(100vh-3.5rem)] max-w-[1120px] px-4 md:px-8">
          <div className="flex w-full flex-col gap-8 pb-10 md:gap-10">
            <HeroTerminal dictionary={dictionary} featured={featured} />

            <section
              id="trabajo"
              className="w-full scroll-mt-28 space-y-4 md:scroll-mt-20 md:space-y-6"
              aria-labelledby="work-heading"
            >
              <div className="space-y-1">
                <SectionPrompt
                  id="work-heading"
                  path={dictionary.sections.workPrompt}
                  branch={dictionary.sections.workBranch}
                  checked
                />
                <p className="max-w-[70ch] font-sans text-sm leading-relaxed text-on-surface-variant md:text-lg md:text-on-surface">
                  {dictionary.sections.workIntro}
                </p>
              </div>

              <div className="space-y-6 md:space-y-10">
                {featured.map((project) => (
                  <FeaturedCase
                    key={project.slug}
                    project={project}
                    dictionary={dictionary}
                  />
                ))}
              </div>
            </section>

            <ProjectsArchive dictionary={dictionary} />
            <CareerLog dictionary={dictionary} />
            <StackGrid dictionary={dictionary} />
            <AboutCard dictionary={dictionary} />
          </div>
        </div>
      </main>
      <SiteFooter newTabLabel={dictionary.nav.newTab} />
    </div>
  );
}
