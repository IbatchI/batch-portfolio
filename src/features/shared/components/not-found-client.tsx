"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { useGlitch } from "@/src/features/shared/hooks/use-glitch";

const LINE_DELAYS = [0, 450, 950, 1500, 1900, 2150, 2350, 2550, 2950, 3450];
const MAIN_BLOCK_DELAY = 3850;

const LINE_CLASS: Record<string, string> = {
  muted: "text-on-surface-variant",
  error: "text-error",
  dim: "text-outline",
};

function getLineClass(style: string): string {
  return LINE_CLASS[style] ?? "text-on-surface-variant";
}

type Props = { notFound: Dictionary["notFound"] };

export function NotFoundClient({ notFound }: Props) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [visible, setVisible] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const { display: num404, isGlitching } = useGlitch("404");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    LINE_DELAYS.forEach((delay, i) => {
      timers.push(setTimeout(() => setVisibleLines(i + 1), delay));
    });
    timers.push(setTimeout(() => setVisible(true), MAIN_BLOCK_DELAY));

    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [visibleLines]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-surface-container px-6 py-6 font-mono">
      <div className="relative z-6 mb-7 w-full max-w-140 overflow-hidden rounded-xl bg-surface-container-high/70 shadow-md">
        <div className="flex h-9 items-center gap-1.5 bg-surface-dim/90 px-3">
          <span className="size-2.5 rounded-full bg-error/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-tertiary-container/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-primary/80" aria-hidden="true" />
          <span className="ml-2 text-[11px] tracking-tight text-on-surface-variant">
            {notFound.terminalTitle}
          </span>
        </div>

        <div ref={logRef} className="max-h-60 min-h-24 overflow-y-auto px-4 py-3">
          {notFound.boot.slice(0, visibleLines).map((line, i) => (
            <p key={i} className="my-0.5 text-xs leading-relaxed tracking-wide">
              {line.suffix === "ok" || line.suffix === "fail" ? (
                <>
                  <span className={getLineClass(line.style)}>{line.text}</span>
                  <span
                    className={
                      line.suffix === "ok" ? "text-primary" : "text-error"
                    }
                  >
                    [{line.suffix.toUpperCase()}]
                  </span>
                </>
              ) : (
                <span className={getLineClass(line.style)}>{line.text}</span>
              )}
            </p>
          ))}
        </div>
      </div>

      <div
        className="relative z-6 w-full max-w-140 text-center transition-all duration-500 ease-out motion-reduce:transition-none"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(14px)",
        }}
      >
        <span
          className="block font-sans font-bold leading-none tracking-tight text-primary transition-all duration-100"
          style={{
            fontSize: "clamp(72px, 16vw, 116px)",
            textShadow: isGlitching
              ? "3px 0 var(--error), -3px 0 var(--primary)"
              : undefined,
            transform: isGlitching ? "skewX(-1deg)" : "none",
          }}
        >
          {num404}
        </span>

        <div className="mx-auto my-5 h-0.5 w-14 bg-outline-variant" />

        <p className="mb-1.5 text-[13px] tracking-wide text-on-surface">
          <span className="text-primary">ERROR:</span> {notFound.subtitle}
        </p>

        <p className="mb-6 text-[11px] tracking-wide text-on-surface-variant/70">
          {notFound.hint}
        </p>

        <div className="mb-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded border border-primary px-5 py-2 text-xs tracking-widest text-primary transition-colors duration-200 hover:bg-primary hover:text-on-primary"
          >
            <span className="mr-1.5">~/</span>
            {notFound.goHome}
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex min-h-11 items-center rounded border border-outline-variant px-5 py-2 text-xs tracking-widest text-on-surface-variant transition-colors duration-200 hover:border-on-surface-variant hover:text-on-surface"
          >
            {notFound.goBack}
          </button>
        </div>

        <p className="text-xs tracking-wide">
          <span className="text-on-surface-variant/60">{notFound.prompt}</span>{" "}
          <span className="animate-cursor text-primary" aria-hidden="true">
            █
          </span>
        </p>
      </div>
    </div>
  );
}
