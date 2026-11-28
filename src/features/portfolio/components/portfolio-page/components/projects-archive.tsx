import { ExternalLink } from "lucide-react";
import { getArchiveProjects } from "@/src/features/shared/lib/portfolio-data";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { SectionPrompt } from "./section-prompt";

type ProjectsArchiveProps = {
  dictionary: Dictionary;
};

export function ProjectsArchive({ dictionary }: ProjectsArchiveProps) {
  const projects = getArchiveProjects();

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
            const title = entry?.name ?? project.key;
            const description = entry?.description ?? "";
            const period = job?.period ?? project.period;
            const host = project.url
              ?.replace(/^https?:\/\//, "")
              .replace(/\/$/, "");

            return (
              <li key={project.slug}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-3 px-3.5 py-3.5 transition-colors hover:bg-surface-container/50 md:items-center md:px-6 md:py-4 [&::-webkit-details-marker]:hidden">
                    <span
                      className="mt-1 font-mono text-xs text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none md:mt-0"
                      aria-hidden="true"
                    >
                      ›
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-sm font-semibold text-on-surface">
                          {project.slug}/
                        </span>
                        <span className="font-mono text-xs text-secondary">
                          {project.company}
                        </span>
                        <span className="font-mono text-xs text-outline">
                          {period}
                        </span>
                      </div>
                      <p className="font-sans text-sm text-on-surface-variant">
                        {title}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-tertiary-fixed-dim/20 bg-surface-container px-2 py-0.5 font-mono text-[11px] text-tertiary-fixed-dim"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </summary>
                  <div className="space-y-3 border-t border-outline-variant/30 bg-surface-container-low/40 px-3.5 py-3.5 md:px-6 md:py-4 md:pl-12">
                    <p className="max-w-[70ch] text-pretty font-sans text-sm leading-relaxed text-on-surface">
                      {description}
                    </p>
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
