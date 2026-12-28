"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { LOCALES, type Locale } from "@/src/features/shared/lib/get-preferred-locale";
import { cn } from "@/src/features/shared/lib/utils";

type LocaleSwitcherProps = {
  locale: Locale;
  labels: Record<Locale, string>;
  label: string;
};

export function LocaleSwitcher({ locale, labels, label }: LocaleSwitcherProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded font-mono text-xs text-on-surface-variant transition-colors hover:text-secondary"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{label}: </span>
        <span className="uppercase">{labels[locale]}</span>
        <ChevronDown
          className={cn(
            "size-3.5 transition-transform motion-reduce:transition-none",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <ul
        id={menuId}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-1 min-w-24 overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-high py-1 shadow-lg"
      >
        {LOCALES.map((option) => {
          const active = option === locale;
          return (
            <li key={option}>
              <Link
                href={`/${option}`}
                scroll={false}
                hrefLang={option}
                lang={option}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex min-h-11 w-full items-center px-3 font-mono text-xs uppercase transition-colors",
                  active
                    ? "bg-surface-container text-primary"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                )}
                onClick={() => setOpen(false)}
              >
                {labels[option]}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
