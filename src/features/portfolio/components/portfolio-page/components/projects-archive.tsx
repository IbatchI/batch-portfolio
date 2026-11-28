import { ExternalLink } from "lucide-react";
import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import { getArchiveProjects } from "@/src/features/shared/lib/portfolio-data";
import { SectionPrompt } from "./section-prompt";

export function ProjectsArchive() {
  const dictionary = useDictionary();
  const projects = getArchiveProjects();

  return (
    <section
      id="archivo"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-4"
      aria-labelledby="archive-heading"
    >
      <div className="space-y-1">
        <SectionPrompt path={dictionary.sections.archivePrompt} />
        <h2 id="archive-heading" className="sr-only">
          {dictionary.sections.archiveTitle}
        </h2>
        <p className="font-sans text-xs text-on-surface-variant md:text-sm">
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

            return (
              <li key={project.slug}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-3 px-3.5 py-3.5 transition-colors hover:bg-surface-container/50 md:items-center md:px-6 md:py-4 [&::-webkit-details-marker]:hidden">
                    <span
                      className="mt-1 font-mono text-xs text-primary transition-transform group-open:rotate-90"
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
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center text-secondary transition-colors hover:text-on-surface"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <ExternalLink className="size-4" aria-hidden="true" />
                        <span className="sr-only">
                          {title} (opens in new tab)
                        </span>
                      </a>
                    ) : null}
                  </summary>
                  <div className="space-y-3 border-t border-outline-variant/30 bg-surface-container-low/40 px-3.5 py-3.5 md:px-6 md:py-4 md:pl-12">
                    <p className="max-w-[70ch] font-sans text-sm leading-relaxed text-on-surface">
                      {description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-surface-container px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
