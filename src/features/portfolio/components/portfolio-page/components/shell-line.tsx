import type { ReactNode } from "react";

type ShellLineProps = {
  handle: string;
  children: ReactNode;
};

export function ShellLine({ handle, children }: ShellLineProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-bold text-secondary">{handle}</span>
      <span className="text-tertiary-fixed-dim">❯</span>
      {children}
    </div>
  );
}
