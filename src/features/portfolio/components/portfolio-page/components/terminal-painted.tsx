import {
  previewTerminalInput,
  type TerminalDirectory,
} from "./terminal-input";
import { TerminalGhost } from "./terminal-ghost";

type TerminalPaintedProps = {
  input: string;
  directories: TerminalDirectory[];
  ghost?: string;
  showCaret?: boolean;
};

export function TerminalPainted({
  input,
  directories,
  ghost = "",
  showCaret = false,
}: TerminalPaintedProps) {
  const preview = previewTerminalInput(input, directories);
  const commandClass =
    preview.tone === "invalid"
      ? "text-error"
      : preview.tone === "valid"
        ? "text-primary"
        : undefined;

  return (
    <span aria-hidden="true" className="pointer-events-none font-medium whitespace-pre">
      <span className={commandClass}>{preview.command}</span>
      {preview.arg !== null ? (
        <span className="text-on-surface"> {preview.arg}</span>
      ) : null}
      <TerminalGhost text={ghost} showCaret={showCaret} />
    </span>
  );
}
