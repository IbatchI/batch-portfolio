import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import type { FlattenedProject } from "@/src/features/shared/lib/portfolio-data";
import { CaseMedia } from "./case-media";

type FeaturedCaseProps = {
  project: FlattenedProject;
};

export function FeaturedCase({ project }: FeaturedCaseProps) {
  const dictionary = useDictionary();
  const entry = dictionary.experience.projects[project.key];
  const job = dictionary.experience.jobs.find(
    (item) => item.company === project.company
  );
  const title = entry?.name ?? project.key;
  const description = entry?.description ?? "";
  const period = job?.period ?? project.period;

  return (
    <article
      id={project.slug}
      className="w-full scroll-mt-28 overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-high/60 shadow-md md:scroll-mt-20"
    >
      <div className="flex h-8 items-center justify-between border-b border-outline-variant/60 bg-surface-dim/80 px-3 md:h-9 md:px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-error/80" />
          <span className="size-2.5 rounded-full bg-tertiary-container/80" />
          <span className="size-2.5 rounded-full bg-primary/80" />
        </div>
        <span className="font-mono text-[11px] font-medium text-on-surface-variant">
          window: {project.windowFile}
        </span>
        <span className="font-mono text-xs text-outline">{project.windowMeta}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 p-3.5 md:gap-6 md:p-6 lg:grid-cols-12">
        <div className="order-1 flex flex-col space-y-3 lg:col-span-7 lg:space-y-4">
          <div>
            <h3 className="mb-2 font-sans text-xl font-semibold tracking-tight text-on-surface md:text-[28px] md:leading-[38px]">
              {title}
            </h3>
            <div className="mb-3 flex flex-wrap gap-1 md:mb-4">
              {project.tech.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-tertiary-fixed-dim/20 bg-surface-container-low px-2 py-0.5 font-mono text-[11px] text-tertiary-fixed-dim md:text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="max-w-[70ch] font-sans text-sm leading-relaxed text-on-surface md:text-base">
              {description}
            </p>
          </div>
        </div>

        <div className="order-2 lg:col-span-5">
          <CaseMedia
            project={project}
            period={period}
            achievements={dictionary.experience.achievements}
          />
        </div>
      </div>
    </article>
  );
}
