type TerminalGhostProps = {
  text: string;
  showCaret: boolean;
};

export function TerminalGhost({ text, showCaret }: TerminalGhostProps) {
  if (!showCaret && !text) return null;
  if (!text) {
    return <span className="animate-cursor text-primary">█</span>;
  }

  return (
    <span className="text-on-surface-variant/50">
      <span className="relative">
        {text[0]}
        {showCaret ? (
          <span className="absolute inset-0 animate-cursor text-primary opacity-0 group-focus-within:opacity-100">
            █
          </span>
        ) : null}
      </span>
      {text.slice(1)}
    </span>
  );
}
