import { ChevronRight, ExternalLink } from "lucide-react";
import { getArchiveProjects } from "@/src/features/shared/lib/portfolio-data";
import { formatDisplayUrl } from "@/src/features/shared/lib/utils";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { SectionPrompt } from "./section-prompt";

type ProjectsArchiveProps = {
  dictionary: Dictionary;
};

export function ProjectsArchive({ dictionary }: ProjectsArchiveProps) {
  const projects = getArchiveProjects();
  const { achievements } = dictionary.experience;

  return (
    <section
      id="archivo"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-4"
      aria-labelledby="archive-heading"
    >
      <div className="space-y-1">
        <SectionPrompt id="archive-heading" path={dictionary.sections.archivePrompt} />
        <p className="font-sans text-sm text-on-surface-variant">
          {dictionary.sections.archiveHint}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-high/60 shadow-md">
        <ul className="divide-y divide-outline-variant/40">
          {projects.map((project) => {
            const entry = dictionary.experience.projects[project.key];
            const job = dictionary.experience.jobs.find(
              (item) => item.company === project.company
            );
            const description = entry?.description ?? "";
            const period = job?.period ?? project.period;
            const host = project.url
              ? formatDisplayUrl(project.url)
              : undefined;

            return (
              <li key={project.slug}>
                <details id={project.slug} className="group scroll-mt-28 md:scroll-mt-20">
                  <summary className="flex cursor-pointer list-none items-start gap-4 px-4 py-4 transition-colors hover:bg-surface-container/50 md:px-5 md:py-5 [&::-webkit-details-marker]:hidden">
                    <ChevronRight
                      className="mt-1 size-3.5 shrink-0 text-outline transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <span className="font-mono text-sm font-semibold tracking-tight text-on-surface">
                          {project.slug}/
                        </span>
                        <span className="font-mono text-xs text-outline">{period}</span>
                      </div>
                      <p className="mt-1 text-sm">
                        <span className="text-secondary">
                          {job?.engagement
                            ? `${project.company} · ${job.engagement}`
                            : project.company}
                        </span>
                        {project.role ? (
                          <>
                            <span className="text-outline"> · </span>
                            <span className="font-medium text-primary">{project.role}</span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </summary>
                  <div className="space-y-4 border-t border-outline-variant/40 bg-surface-container-low/40 px-4 py-4 pl-11 md:px-5 md:py-5 md:pl-12">
                    <p className="max-w-[70ch] text-pretty font-sans text-sm leading-relaxed text-on-surface">
                      {description}
                    </p>
                    <ul className="grid gap-x-6 gap-y-2 font-mono text-xs text-on-surface sm:grid-cols-2">
                      {project.achievements.map((key) => (
                        <li key={key} className="flex gap-2">
                          <span className="text-primary" aria-hidden="true">
                            ›
                          </span>
                          {achievements[key as keyof typeof achievements] ?? key}
                        </li>
                      ))}
                    </ul>
                    <ul className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded bg-surface-container px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-on-surface"
                      >
                        <span className="break-all">{host}</span>
                        <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="sr-only">{dictionary.nav.newTab}</span>
                      </a>
                    ) : null}
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
