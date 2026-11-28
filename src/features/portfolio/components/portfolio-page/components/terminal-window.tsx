import { cn } from "@/src/features/shared/lib/utils";

type TerminalWindowProps = {
  title?: React.ReactNode;
  meta?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
};

export function TerminalWindow({
  title,
  meta,
  children,
  className,
  bodyClassName,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-high/70 shadow-md",
        className
      )}
    >
      <div className="flex h-8 items-center justify-between border-b border-outline-variant/60 bg-surface-dim/90 px-3.5 md:h-9 md:px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="inline-block size-2.5 rounded-full bg-error/90 md:size-3" />
          <span className="inline-block size-2.5 rounded-full bg-tertiary-container/90 md:size-3" />
          <span className="inline-block size-2.5 rounded-full bg-primary/90 md:size-3" />
        </div>
        {title ? (
          <span className="font-mono text-[11px] font-medium tracking-tight text-on-surface-variant/80">
            {title}
          </span>
        ) : (
          <span className="sr-only">Terminal window</span>
        )}
        <div className="flex min-w-10 justify-end">
          {meta ? (
            <span className="font-mono text-[11px] text-outline md:text-xs">
              {meta}
            </span>
          ) : null}
        </div>
      </div>
      <div className={cn("p-3.5 md:p-6", bodyClassName)}>{children}</div>
    </div>
  );
}
