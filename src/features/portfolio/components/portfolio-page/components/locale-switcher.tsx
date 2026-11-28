"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import {
  LOCALES,
  type Locale,
} from "@/src/features/shared/lib/get-preferred-locale";
import { cn } from "@/src/features/shared/lib/utils";

function hrefForLocale(pathname: string, current: Locale, next: Locale) {
  const stripped =
    pathname.replace(new RegExp(`^/${current}(?=/|$)`), "") || "/";
  if (stripped === "/") return `/${next}`;
  return `/${next}${stripped}`;
}

export function LocaleSwitcher() {
  const dictionary = useDictionary();
  const params = useParams();
  const pathname = usePathname();
  const locale = (params.locale as Locale) ?? "es";
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const labels: Record<Locale, string> = {
    es: dictionary.nav.localeEs,
    en: dictionary.nav.localeEn,
  };

  function selectLocale(next: Locale) {
    if (next === locale) {
      setOpen(false);
      return;
    }

    window.location.assign(hrefForLocale(pathname, locale, next));
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded font-mono text-xs text-on-surface-variant transition-colors hover:text-secondary"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="uppercase">{labels[locale]}</span>
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full z-50 mt-1 min-w-24 overflow-hidden rounded-lg border border-outline-variant/40 bg-surface-container-high py-1 shadow-lg"
        >
          {LOCALES.map((option) => {
            const active = option === locale;
            return (
              <li key={option} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={cn(
                    "flex min-h-11 w-full items-center px-3 text-left font-mono text-xs transition-colors",
                    active
                      ? "bg-surface-container text-primary"
                      : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  )}
                  onClick={() => selectLocale(option)}
                >
                  {labels[option]}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
