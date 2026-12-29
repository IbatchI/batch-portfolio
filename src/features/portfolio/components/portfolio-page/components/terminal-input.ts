export type TerminalEntry = {
  label: string;
  /** Element to jump to. */
  id?: string;
};

/** Without an id it is not a page section: `ls` shows it, `cd` cannot go there. */
export type TerminalDirectory = TerminalEntry & {
  entries: TerminalEntry[];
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
  | { type: "missing"; command: string; path: string }
  | { type: "list-only"; path: string }
  | { type: "list"; entries: TerminalEntry[]; inline: boolean }
  | { type: "go"; id: string }
  | { type: "clear" }
  | { type: "help" };

export const COMMANDS = ["cd", "ls", "clear", "help"] as const;
const CD = "cd";
const LS = "ls";
const CLEAR = "clear";
const HELP = "help";

function split(input: string): { command: string; arg: string | null } {
  const index = input.indexOf(" ");
  if (index === -1) return { command: input, arg: null };
  return { command: input.slice(0, index), arg: input.slice(index + 1) };
}

function toPath(command: string, arg: string): string {
  return command === LS ? arg.replace(/^\s*-\w+(\s+|$)/, "") : arg;
}

/** What `ls` suggests: the personal lists first, since the sections are already on the page. */
function getListable(directories: TerminalDirectory[]): TerminalDirectory[] {
  return [
    ...directories.filter((directory) => !directory.id),
    ...directories.filter((directory) => directory.id),
  ];
}

export function previewTerminalInput(
  input: string,
  directories: TerminalDirectory[],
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

  if (!typedCommand && command !== CD && command !== LS) {
    const [first, ...rest] = commands;
    return {
      tone,
      command,
      arg,
      ghost: first && first !== command ? first.slice(command.length) : "",
      alternatives: [...rest],
    };
  }

  if (command !== CD && command !== LS) {
    return { tone, command, arg, ghost: "", alternatives: [] };
  }

  const path = toPath(command, arg ?? "");
  const candidates =
    command === LS
      ? getListable(directories)
      : directories.filter((directory) => directory.id);
  const matches = candidates.filter((item) => item.label.startsWith(path));
  const needsSpace = !typedCommand || (path === "" && /\S$/.test(arg ?? ""));
  const [first, ...rest] = matches;

  return {
    tone,
    command,
    arg,
    ghost: first
      ? `${needsSpace ? " " : ""}${first.label.slice(path.length)}`
      : "",
    alternatives: rest.map((item) => item.label),
  };
}

export function runTerminalInput(
  input: string,
  directories: TerminalDirectory[],
): TerminalRun {
  const trimmed = input.trim();
  if (!trimmed) return { type: "empty" };

  const { command, arg } = split(trimmed);
  if (command === CLEAR || command === HELP) {
    if ((arg ?? "").trim()) return { type: "not-found", command: trimmed };
    return { type: command === CLEAR ? "clear" : "help" };
  }
  if (command !== CD && command !== LS) return { type: "not-found", command };

  const path = toPath(command, arg ?? "").trim();
  if (command === LS && !path) {
    const entries = directories.map(({ label, id }) => ({ label: `${label}/`, id }));
    return { type: "list", entries, inline: true };
  }

  const directory = directories.find((item) => item.label === path.replace(/\/$/, ""));
  if (!directory) return { type: "missing", command, path };
  if (command === LS) return { type: "list", entries: directory.entries, inline: false };
  if (!directory.id) return { type: "list-only", path: directory.label };
  return { type: "go", id: directory.id };
}

export function selfCheckTerminalInput(): void {
  const es: TerminalDirectory[] = [
    { label: "trabajo", id: "trabajo", entries: [] },
    { label: "trayectoria", id: "trayectoria", entries: [] },
    { label: "stack", id: "stack", entries: [] },
    { label: "sobre-mi", id: "sobre-mi", entries: [] },
    { label: "archivo", id: "archivo", entries: [{ label: "yclick/", id: "yclick" }] },
    { label: "pelis", entries: [{ label: "Cinema Paradiso" }] },
  ];
  const en: TerminalDirectory[] = [
    { label: "work", id: "trabajo", entries: [] },
    { label: "career", id: "trayectoria", entries: [] },
    { label: "stack", id: "stack", entries: [] },
    { label: "about", id: "sobre-mi", entries: [] },
    { label: "archive", id: "archivo", entries: [] },
  ];

  const expectPreview = (
    input: string,
    directories: TerminalDirectory[],
    tone: TerminalTone,
    ghost: string,
    alternatives: string,
  ) => {
    const preview = previewTerminalInput(input, directories);
    const got = `${preview.tone}|${preview.ghost}|${preview.alternatives.join(",")}`;
    const want = `${tone}|${ghost}|${alternatives}`;
    if (got !== want) throw new Error(`${input}: ${got} != ${want}`);
  };

  const expectRun = (
    input: string,
    directories: TerminalDirectory[],
    want: string,
  ) => {
    const result = runTerminalInput(input, directories);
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
                : result.type === "list-only"
                  ? `list-only:${result.path}`
                  : result.type === "list"
                    ? `list:${result.entries.map((entry) => entry.label).join(",")}`
                    : "empty";
    if (got !== want) throw new Error(`run ${input}: ${got} != ${want}`);
  };

  expectPreview("c", es, "valid", "d", "clear");
  expectPreview("cl", es, "valid", "ear", "");
  expectPreview("clear", es, "valid", "", "");
  expectPreview("clear ", es, "valid", "", "");
  expectPreview("clear foo", es, "valid", "", "");
  expectPreview("ca", es, "invalid", "", "");
  expectPreview("cd", es, "valid", " trabajo", "trayectoria,stack,sobre-mi,archivo");
  expectPreview("cd ", es, "valid", "trabajo", "trayectoria,stack,sobre-mi,archivo");
  expectPreview("cd tra", es, "valid", "bajo", "trayectoria");
  expectPreview("cd trab", es, "valid", "ajo", "");
  expectPreview("cd foo", es, "valid", "", "");
  expectPreview("cd Trabajo", es, "valid", "", "");
  expectPreview("cd ", en, "valid", "work", "career,stack,about,archive");
  expectPreview("cd a", en, "valid", "bout", "archive");
  expectPreview("cd c", en, "valid", "areer", "");

  expectRun("", es, "empty");
  expectRun("   ", es, "empty");
  expectRun("ca", es, "not-found:ca");
  expectRun("pwd", es, "not-found:pwd");
  expectRun("cd", es, "missing:");
  expectRun("cd tra", es, "missing:tra");
  expectRun("cd foo", es, "missing:foo");
  expectRun("cd Trabajo", es, "missing:Trabajo");
  expectRun("cd trabajo", es, "go:trabajo");
  expectRun("cd  trabajo", es, "go:trabajo");
  expectRun("cd trabajo extra", es, "missing:trabajo extra");
  expectRun("cd work", en, "go:trabajo");
  expectRun("cd about", en, "go:sobre-mi");
  expectRun("cd archivo", es, "go:archivo");
  expectRun("cd archive", en, "go:archivo");
  expectRun("clear", es, "clear");
  expectRun("  clear", es, "clear");
  expectRun("clear foo", es, "not-found:clear foo");
  expectPreview("h", es, "valid", "elp", "");
  expectPreview("help", es, "valid", "", "");
  expectPreview("help foo", es, "valid", "", "");
  expectRun("help", es, "help");
  expectRun("  help", es, "help");
  expectRun("help foo", es, "not-found:help foo");

  const lsRest = "trabajo,trayectoria,stack,sobre-mi,archivo";
  expectPreview("", es, "idle", "", "");
  expectPreview("l", es, "valid", "s", "");
  expectPreview("ls", es, "valid", " pelis", lsRest);
  expectPreview("ls ", es, "valid", "pelis", lsRest);
  expectPreview("ls -1", es, "valid", " pelis", lsRest);
  expectPreview("ls -1 pe", es, "valid", "lis", "");
  expectPreview("cd p", es, "valid", "", "");

  const all = "list:trabajo/,trayectoria/,stack/,sobre-mi/,archivo/,pelis/";
  expectRun("ls", es, all);
  expectRun("ls -1", es, all);
  expectRun("ls pelis", es, "list:Cinema Paradiso");
  expectRun("ls -1 pelis/", es, "list:Cinema Paradiso");
  expectRun("ls archivo", es, "list:yclick/");
  expectRun("ls foo", es, "missing:foo");
  expectRun("cd pelis", es, "list-only:pelis");
  expectRun("cd trabajo/", es, "go:trabajo");
}
