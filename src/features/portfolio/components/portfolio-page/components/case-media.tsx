import { ExternalLink } from "lucide-react";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import type { FlattenedProject } from "@/src/features/shared/lib/portfolio-data";
import { formatDisplayUrl } from "@/src/features/shared/lib/utils";

type CaseMediaProps = {
  project: FlattenedProject;
  period: string;
  engagement?: string;
  achievements: Dictionary["experience"]["achievements"];
  newTabLabel: string;
};

export function CaseMedia({
  project,
  period,
  engagement,
  achievements,
  newTabLabel,
}: CaseMediaProps) {
  const host = project.url
    ? formatDisplayUrl(project.url)
    : `${project.slug}.local`;

  const visibleAchievements = project.achievements.slice(0, 6);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest shadow-inner">
      <div
        className="flex h-6 items-center gap-1.5 border-b border-outline-variant/40 bg-surface-dim px-2.5 md:h-7 md:px-3"
        aria-hidden="true"
      >
        <div className="flex gap-1">
          <span className="size-2 rounded-full bg-surface-variant" />
          <span className="size-2 rounded-full bg-surface-variant" />
        </div>
        <div className="flex-1 truncate rounded bg-surface-container-high px-2 font-mono text-[11px] text-on-surface-variant/70">
          {host}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between space-y-3 p-3 font-mono text-xs text-on-surface-variant/80 md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded border border-outline-variant/40 bg-surface-container-low px-3 py-2">
          <span className="font-medium text-secondary">
            {engagement ? `${project.company} · ${engagement}` : project.company}
          </span>
          <span className="font-bold text-primary">{period}</span>
        </div>

        <ul className="space-y-2">
          {visibleAchievements.map((key) => (
            <li key={key} className="flex gap-2">
              <span className="text-primary" aria-hidden="true">
                ›
              </span>
              <span className="text-on-surface">
                {achievements[key as keyof typeof achievements] ?? key}
              </span>
            </li>
          ))}
        </ul>

        <div className="rounded border border-outline-variant/40 bg-surface-variant/40 text-[11px]">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-10 items-center gap-1.5 px-2.5 text-secondary transition-colors hover:text-on-surface"
            >
              <span className="truncate">{host}</span>
              <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
              <span className="sr-only">{newTabLabel}</span>
            </a>
          ) : (
            <span className="block p-2.5 text-on-surface-variant">
              engine: {project.windowMeta}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
