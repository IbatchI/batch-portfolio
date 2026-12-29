import Link from "next/link";
import { cn } from "@/src/features/shared/lib/utils";
import type { TerminalEntry } from "./terminal-input";

type TerminalListingProps = {
  entries: TerminalEntry[];
  inline: boolean;
};

export function TerminalListing({ entries, inline }: TerminalListingProps) {
  return (
    <div role="status">
      <ul
        className={cn(
          "font-mono text-sm text-on-surface",
          inline && "flex flex-wrap gap-x-4"
        )}
      >
        {entries.map(({ label, id }) => (
          <li key={label} className="py-0.5">
            {id ? (
              <Link
                href={`#${id}`}
                className="text-secondary underline-offset-2 transition-colors hover:text-on-surface hover:underline"
              >
                {label}
              </Link>
            ) : (
              label
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
