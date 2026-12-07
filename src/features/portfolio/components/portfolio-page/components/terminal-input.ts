export type TerminalSection = {
  label: string;
  id: string;
};

export type TerminalTone = "idle" | "valid" | "invalid";

export type TerminalPreview = {
  tone: TerminalTone;
  command: string;
  arg: string | null;
  ghost: string;
  alternatives: string[];
};

export type TerminalRun =
  | { type: "empty" }
  | { type: "not-found"; command: string }
  | { type: "missing"; path: string }
  | { type: "go"; id: string }
  | { type: "clear" }
  | { type: "help" };

export const COMMANDS = ["cd", "clear", "help"] as const;
const CD = "cd";
const CLEAR = "clear";
const HELP = "help";

function split(input: string): { command: string; arg: string | null } {
  const index = input.indexOf(" ");
  if (index === -1) return { command: input, arg: null };
  return { command: input.slice(0, index), arg: input.slice(index + 1) };
}

export function previewTerminalInput(
  input: string,
  sections: TerminalSection[],
): TerminalPreview {
  const { command, arg } = split(input);
  const typedCommand = arg !== null;
  const commands = COMMANDS.filter((name) => name.startsWith(command));
  const tone: TerminalTone =
    command.length === 0 && !typedCommand
      ? "idle"
      : !typedCommand && commands.length > 0
        ? "valid"
        : typedCommand && (COMMANDS as readonly string[]).includes(command)
          ? "valid"
          : "invalid";

  if (tone !== "valid") {
    return { tone, command, arg, ghost: "", alternatives: [] };
  }

  if (!typedCommand && command !== CD) {
    const [first, ...rest] = commands;
    return {
      tone,
      command,
      arg,
      ghost: first && first !== command ? first.slice(command.length) : "",
      alternatives: [...rest],
    };
  }

  if (command !== CD) {
    return { tone, command, arg, ghost: "", alternatives: [] };
  }

  const path = arg ?? "";
  const matches = sections.filter((section) => section.label.startsWith(path));
  const [first, ...rest] = matches;

  return {
    tone,
    command,
    arg,
    ghost: first
      ? `${typedCommand ? "" : " "}${first.label.slice(path.length)}`
      : "",
    alternatives: rest.map((section) => section.label),
  };
}

export function runTerminalInput(
  input: string,
  sections: TerminalSection[],
): TerminalRun {
  const trimmed = input.trim();
  if (!trimmed) return { type: "empty" };

  const { command, arg } = split(trimmed);
  if (command === CLEAR || command === HELP) {
    if ((arg ?? "").trim()) return { type: "not-found", command: trimmed };
    return { type: command === CLEAR ? "clear" : "help" };
  }
  if (command !== CD) return { type: "not-found", command };

  const path = (arg ?? "").trim();
  const section = sections.find((item) => item.label === path);
  if (!section) return { type: "missing", path };
  return { type: "go", id: section.id };
}

export function selfCheckTerminalInput(): void {
  const es: TerminalSection[] = [
    { label: "trabajo", id: "trabajo" },
    { label: "trayectoria", id: "trayectoria" },
    { label: "stack", id: "stack" },
    { label: "sobre-mi", id: "sobre-mi" },
  ];
  const en: TerminalSection[] = [
    { label: "work", id: "trabajo" },
    { label: "career", id: "trayectoria" },
    { label: "stack", id: "stack" },
    { label: "about", id: "sobre-mi" },
  ];

  const expectPreview = (
    input: string,
    sections: TerminalSection[],
    tone: TerminalTone,
    ghost: string,
    alternatives: string,
  ) => {
    const preview = previewTerminalInput(input, sections);
    const got = `${preview.tone}|${preview.ghost}|${preview.alternatives.join(",")}`;
    const want = `${tone}|${ghost}|${alternatives}`;
    if (got !== want) throw new Error(`${input}: ${got} != ${want}`);
  };

  const expectRun = (
    input: string,
    sections: TerminalSection[],
    want: string,
  ) => {
    const result = runTerminalInput(input, sections);
    const got =
      result.type === "go"
        ? `go:${result.id}`
        : result.type === "not-found"
          ? `not-found:${result.command}`
          : result.type === "missing"
            ? `missing:${result.path}`
            : result.type === "clear"
              ? "clear"
              : result.type === "help"
                ? "help"
                : "empty";
    if (got !== want) throw new Error(`run ${input}: ${got} != ${want}`);
  };

  expectPreview("c", es, "valid", "d", "clear");
  expectPreview("cl", es, "valid", "ear", "");
  expectPreview("clear", es, "valid", "", "");
  expectPreview("clear ", es, "valid", "", "");
  expectPreview("clear foo", es, "valid", "", "");
  expectPreview("ca", es, "invalid", "", "");
  expectPreview("cd", es, "valid", " trabajo", "trayectoria,stack,sobre-mi");
  expectPreview("cd ", es, "valid", "trabajo", "trayectoria,stack,sobre-mi");
  expectPreview("cd tra", es, "valid", "bajo", "trayectoria");
  expectPreview("cd trab", es, "valid", "ajo", "");
  expectPreview("cd foo", es, "valid", "", "");
  expectPreview("cd Trabajo", es, "valid", "", "");
  expectPreview("cd ", en, "valid", "work", "career,stack,about");
  expectPreview("cd c", en, "valid", "areer", "");

  expectRun("", es, "empty");
  expectRun("   ", es, "empty");
  expectRun("ca", es, "not-found:ca");
  expectRun("ls", es, "not-found:ls");
  expectRun("cd", es, "missing:");
  expectRun("cd tra", es, "missing:tra");
  expectRun("cd foo", es, "missing:foo");
  expectRun("cd Trabajo", es, "missing:Trabajo");
  expectRun("cd trabajo", es, "go:trabajo");
  expectRun("cd  trabajo", es, "go:trabajo");
  expectRun("cd trabajo extra", es, "missing:trabajo extra");
  expectRun("cd work", en, "go:trabajo");
  expectRun("cd about", en, "go:sobre-mi");
  expectRun("clear", es, "clear");
  expectRun("  clear", es, "clear");
  expectRun("clear foo", es, "not-found:clear foo");
  expectPreview("h", es, "valid", "elp", "");
  expectPreview("help", es, "valid", "", "");
  expectPreview("help foo", es, "valid", "", "");
  expectRun("help", es, "help");
  expectRun("  help", es, "help");
  expectRun("help foo", es, "not-found:help foo");
}
