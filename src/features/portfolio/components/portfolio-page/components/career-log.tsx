import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import { SectionPrompt } from "./section-prompt";

export function CareerLog() {
  const dictionary = useDictionary();

  return (
    <section
      id="trayectoria"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-6"
      aria-labelledby="career-heading"
    >
      <div>
        <SectionPrompt
          path={dictionary.sections.careerPrompt}
          command="git"
          args="log --oneline"
        />
        <h2 id="career-heading" className="sr-only">
          {dictionary.sections.careerPrompt}
        </h2>
      </div>

      <div className="space-y-4 rounded-xl border border-outline-variant/60 bg-surface-container-high/60 p-4 shadow-md md:p-6">
        {portfolioData.experience.map((job, index) => {
          const jobCopy = dictionary.experience.jobs.find(
            (entry) => entry.company === job.company
          );
          const opacity =
            index === 0
              ? "bg-primary"
              : index === 1
                ? "bg-primary/80"
                : index === 2
                  ? "bg-primary/60"
                  : "bg-primary/40";

          return (
            <div
              key={job.company}
              className="relative space-y-1 border-l border-outline-variant pl-5 md:pl-8"
            >
              <div
                className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ring-2 ring-surface-container-high ${opacity}`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                <span className="font-bold text-tertiary-fixed-dim">
                  {job.commitHash}
                </span>
                <span className="text-outline" aria-hidden="true">
                  |
                </span>
                <span className="text-tertiary-container">
                  {jobCopy?.period ?? job.period}
                </span>
                <span className="text-outline" aria-hidden="true">
                  |
                </span>
                <span className="font-semibold text-on-surface">{job.company}</span>
              </div>
              {jobCopy?.role ? (
                <p className="font-mono text-xs font-medium text-secondary">
                  {jobCopy.role}
                </p>
              ) : null}
              <ul className="space-y-1 pt-0.5 font-mono text-xs text-on-surface-variant">
                {job.projects.map((project) => {
                  const entry = dictionary.experience.projects[project.key];
                  return (
                    <li key={project.slug} className="flex gap-2">
                      <span className="text-primary" aria-hidden="true">
                        *
                      </span>
                      {project.featured ? (
                        <a
                          href={`#${project.slug}`}
                          className="text-secondary transition-colors hover:text-on-surface"
                        >
                          {entry?.name ?? project.key}
                        </a>
                      ) : (
                        <span>{entry?.name ?? project.key}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
