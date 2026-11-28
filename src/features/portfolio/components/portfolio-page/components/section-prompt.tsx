type SectionPromptProps = {
  id: string;
  path: string;
  branch?: string;
  command?: string;
  args?: string;
  checked?: boolean;
};

export function SectionPrompt({
  id,
  path,
  branch,
  command,
  args,
  checked,
}: SectionPromptProps) {
  return (
    <h2
      id={id}
      className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-normal md:text-sm"
    >
      <span className="font-medium text-secondary">{path}</span>
      {branch ? (
        <span>
          <span className="text-tertiary-fixed-dim">git:(</span>
          <span className="font-medium text-error">{branch}</span>
          <span className="text-tertiary-fixed-dim">)</span>
        </span>
      ) : null}
      {command ? (
        <span className="font-medium text-primary">{command}</span>
      ) : null}
      {args ? <span className="text-on-surface-variant">{args}</span> : null}
      {checked ? (
        <span className="font-bold text-primary" aria-hidden="true">
          ✔
        </span>
      ) : null}
    </h2>
  );
}
