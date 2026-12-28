import Link from "next/link";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { SectionPrompt } from "./section-prompt";

const DOT_OPACITY = ["bg-primary", "bg-primary/80", "bg-primary/60", "bg-primary/40"];

type CareerLogProps = {
  dictionary: Dictionary;
};

export function CareerLog({ dictionary }: CareerLogProps) {
  return (
    <section
      id="trayectoria"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-6"
      aria-labelledby="career-heading"
    >
      <SectionPrompt
        id="career-heading"
        path={dictionary.sections.careerPrompt}
        command="git"
        args="log --oneline"
      />

      <ol className="space-y-4 rounded-xl border border-outline-variant/60 bg-surface-container-high/60 p-4 shadow-md md:p-6">
        {portfolioData.experience.map((job, index) => {
          const jobCopy = dictionary.experience.jobs.find(
            (entry) => entry.company === job.company
          );

          return (
            <li
              key={job.company}
              className="relative space-y-1 border-l border-outline-variant pl-5 md:pl-8"
            >
              <div
                className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ring-2 ring-surface-container-high ${DOT_OPACITY[index] ?? "bg-primary/40"}`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                <span className="font-bold text-tertiary-fixed-dim" aria-hidden="true">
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
                <h3 className="font-semibold text-on-surface">{job.company}</h3>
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
                        <Link
                          href={`#${project.slug}`}
                          className="py-0.5 text-secondary underline-offset-2 transition-colors hover:text-on-surface hover:underline"
                        >
                          {entry?.name ?? project.key}
                        </Link>
                      ) : (
                        <span className="py-0.5">{entry?.name ?? project.key}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
