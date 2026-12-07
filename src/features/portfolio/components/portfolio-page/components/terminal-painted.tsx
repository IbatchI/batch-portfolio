import {
  previewTerminalInput,
  type TerminalSection,
} from "./terminal-input";
import { TerminalGhost } from "./terminal-ghost";

type TerminalPaintedProps = {
  input: string;
  sections: TerminalSection[];
  ghost?: string;
  showCaret?: boolean;
};

export function TerminalPainted({
  input,
  sections,
  ghost = "",
  showCaret = false,
}: TerminalPaintedProps) {
  const preview = previewTerminalInput(input, sections);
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
