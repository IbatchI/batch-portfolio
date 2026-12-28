"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { requestSection } from "@/src/features/portfolio/hooks/use-active-section";
import type { NavLabels } from "@/src/features/shared/types/dictionaries";
import { NAV_ITEMS } from "./site-header";
import { ShellLine } from "./shell-line";
import {
  COMMANDS,
  previewTerminalInput,
  runTerminalInput,
  type TerminalSection,
} from "./terminal-input";
import { TerminalPainted } from "./terminal-painted";

type HistoryEntry = {
  id: number;
  input: string;
  error?: string;
  output?: string;
};

type TerminalPromptProps = {
  handle: string;
  nav: NavLabels;
  commandLabel: string;
  commandNotFound: string;
  noSuchDirectory: string;
};

export function TerminalPrompt({
  handle,
  nav,
  commandLabel,
  commandNotFound,
  noSuchDirectory,
}: TerminalPromptProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const [value, setValue] = useState("");
  const [caret, setCaret] = useState(0);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const sections: TerminalSection[] = NAV_ITEMS.map((item) => ({
    id: item.id,
    label: nav[item.labelKey].replace(/^~\//, ""),
  }));
  const preview = previewTerminalInput(value, sections);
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

  function submit() {
    const result = runTerminalInput(value, sections);
    if (result.type === "empty") return;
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
          ? noSuchDirectory.replace("{path}", result.path)
          : undefined;
    const output = result.type === "help" ? COMMANDS.join("\n") : undefined;

    nextId.current += 1;
    setHistory((entries) => [
      ...entries,
      { id: nextId.current, input: value.trim(), error, output },
    ]);
    setValue("");
    setCaret(0);

    if (result.type !== "go") return;
    requestSection(result.id);
    document.getElementById(result.id)?.scrollIntoView({ block: "start" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const atInputEnd = event.currentTarget.selectionStart === value.length;
    if (event.key === "Tab" && !event.shiftKey && preview.ghost && atInputEnd) {
      event.preventDefault();
      const next = value + preview.ghost;
      setValue(next);
      setCaret(next.length);
      requestAnimationFrame(() => {
        inputRef.current?.setSelectionRange(next.length, next.length);
      });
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
            <TerminalPainted input={entry.input} sections={sections} />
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
        </div>
      ))}

      <div className="cursor-text">
        <label className="sr-only" htmlFor={inputId}>
          {commandLabel}
        </label>
        <ShellLine handle={handle}>
          <span className="group relative inline-flex min-w-[1ch] items-center">
            <input
              ref={inputRef}
              id={inputId}
              value={value}
              aria-autocomplete="inline"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="absolute inset-0 w-full bg-transparent p-0 font-mono font-medium text-transparent outline-none focus-visible:outline-none"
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
              sections={sections}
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
