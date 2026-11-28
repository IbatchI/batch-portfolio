import { cn } from "@/src/features/shared/lib/utils";

type SectionPromptProps = {
  path: string;
  branch?: string;
  command?: string;
  args?: string;
  checked?: boolean;
  meta?: string;
  className?: string;
};

export function SectionPrompt({
  path,
  branch,
  command,
  args,
  checked,
  meta,
  className,
}: SectionPromptProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 font-mono text-xs md:text-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-medium text-secondary">{path}</span>
        {branch ? (
          <>
            <span className="text-tertiary-fixed-dim">git:(</span>
            <span className="font-medium text-error">{branch}</span>
            <span className="text-tertiary-fixed-dim">)</span>
          </>
        ) : null}
        {command ? (
          <span className="font-medium text-primary">{command}</span>
        ) : null}
        {args ? (
          <span className="text-on-surface-variant">{args}</span>
        ) : null}
        {checked ? (
          <span className="font-bold text-primary" aria-hidden="true">
            ✔
          </span>
        ) : null}
      </div>
      {meta ? <span className="text-xs text-outline">{meta}</span> : null}
    </div>
  );
}
