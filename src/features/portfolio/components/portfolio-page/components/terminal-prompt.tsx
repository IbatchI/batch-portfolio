"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { flushSync } from "react-dom";
import { requestSection } from "@/src/features/portfolio/hooks/use-active-section";
import { ShellLine } from "./shell-line";
import {
  COMMANDS,
  previewTerminalInput,
  runTerminalInput,
  type TerminalDirectory,
  type TerminalEntry,
} from "./terminal-input";
import { TerminalListing } from "./terminal-listing";
import { TerminalPainted } from "./terminal-painted";

type HistoryEntry = {
  id: number;
  input: string;
  error?: string;
  output?: string;
  listing?: { entries: TerminalEntry[]; inline: boolean };
};

type TerminalPromptProps = {
  handle: string;
  directories: TerminalDirectory[];
  commandLabel: string;
  commandNotFound: string;
  noSuchDirectory: string;
  listOnly: string;
};

export function TerminalPrompt({
  handle,
  directories,
  commandLabel,
  commandNotFound,
  noSuchDirectory,
  listOnly,
}: TerminalPromptProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const commands = useRef<string[]>([]);
  const commandIndex = useRef(0);
  const [value, setValue] = useState("");
  const [caret, setCaret] = useState(0);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const preview = previewTerminalInput(value, directories);
  const atEnd = caret === value.length;

  useEffect(() => {
    const surface = inputRef.current?.closest("[data-terminal-surface]");
    if (!surface) return;

    function focusFromSurface(event: Event) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("a, button, input, textarea, select, label")) return;
      event.preventDefault();
      inputRef.current?.focus();
    }

    surface.addEventListener("mousedown", focusFromSurface);
    return () => surface.removeEventListener("mousedown", focusFromSurface);
  }, []);

  function syncCaret(element: HTMLInputElement) {
    setCaret(element.selectionStart ?? value.length);
  }

  function replaceInput(next: string) {
    setValue(next);
    setCaret(next.length);
    requestAnimationFrame(() => {
      inputRef.current?.setSelectionRange(next.length, next.length);
    });
  }

  function recallCommand(step: -1 | 1) {
    const index = commandIndex.current + step;
    if (index < 0 || index > commands.current.length) return;
    commandIndex.current = index;
    replaceInput(commands.current[index] ?? "");
  }

  function goToSection(id: string) {
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ block: "start" });

    requestSection(id);
    if (window.matchMedia("(pointer: coarse)").matches) {
      inputRef.current?.blur();
      // Closing the on-screen keyboard moves the page after the first jump.
      window.visualViewport?.addEventListener("resize", scroll, {
        signal: AbortSignal.timeout(600),
      });
    }
    scroll();
  }

  function submit() {
    const result = runTerminalInput(value, directories);
    if (result.type === "empty") return;
    commands.current.push(value.trim());
    commandIndex.current = commands.current.length;
    if (result.type === "clear") {
      setHistory([]);
      setValue("");
      setCaret(0);
      return;
    }

    const error =
      result.type === "not-found"
        ? commandNotFound.replace("{command}", result.command)
        : result.type === "missing"
          ? noSuchDirectory
              .replace("{command}", result.command)
              .replace("{path}", result.path)
          : result.type === "list-only"
            ? listOnly.replaceAll("{path}", result.path)
            : undefined;
    const listing = result.type === "list" ? result : undefined;
    const output = result.type === "help" ? COMMANDS.join("\n") : undefined;

    nextId.current += 1;
    // The new history line pushes the sections down, so it must be on the page before jumping.
    flushSync(() => {
      setHistory((entries) => [
        ...entries,
        { id: nextId.current, input: value.trim(), error, output, listing },
      ]);
      setValue("");
      setCaret(0);
    });

    if (result.type === "go") goToSection(result.id);
    // A long answer can push the prompt below the screen.
    else inputRef.current?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const atInputEnd = event.currentTarget.selectionStart === value.length;
    if (event.key === "Tab" && !event.shiftKey && preview.ghost && atInputEnd) {
      event.preventDefault();
      replaceInput(value + preview.ghost);
      return;
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      recallCommand(event.key === "ArrowUp" ? -1 : 1);
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="space-y-3">
      {history.map((entry) => (
        <div key={entry.id} className="space-y-1">
          <ShellLine handle={handle}>
            <TerminalPainted input={entry.input} directories={directories} />
          </ShellLine>
          {entry.error ? (
            <p role="alert" className="font-mono text-sm text-error">
              {entry.error}
            </p>
          ) : null}
          {entry.output ? (
            <p role="status" className="font-mono text-sm whitespace-pre text-on-surface">
              {entry.output}
            </p>
          ) : null}
          {entry.listing ? <TerminalListing {...entry.listing} /> : null}
        </div>
      ))}

      <div className="cursor-text">
        <label className="sr-only" htmlFor={inputId}>
          {commandLabel}
        </label>
        <ShellLine handle={handle}>
          <span className="group relative inline-flex min-w-[1ch] items-center">
            {/* iOS zooms the page when a focused input is under 16px. */}
            <input
              ref={inputRef}
              id={inputId}
              value={value}
              aria-autocomplete="inline"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="absolute inset-0 w-full bg-transparent p-0 font-mono font-medium text-transparent outline-none focus-visible:outline-none pointer-coarse:text-base"
              style={{
                caretColor: atEnd ? "transparent" : "var(--on-surface)",
              }}
              onChange={(event) => {
                const next = event.target.value.replace(/^\s+/, "");
                setValue(next);
                const element = event.target;
                requestAnimationFrame(() => syncCaret(element));
              }}
              onKeyDown={onKeyDown}
              onKeyUp={(event) => syncCaret(event.currentTarget)}
              onClick={(event) => syncCaret(event.currentTarget)}
              onSelect={(event) => syncCaret(event.currentTarget)}
            />
            <TerminalPainted
              input={value}
              directories={directories}
              ghost={preview.ghost}
              showCaret={atEnd}
            />
          </span>
          {preview.alternatives.map((label) => (
            <span
              key={label}
              aria-hidden="true"
              className="font-medium text-on-surface-variant/50"
            >
              {label}
            </span>
          ))}
        </ShellLine>
      </div>
    </div>
  );
}
