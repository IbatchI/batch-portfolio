"use client";

import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import { cn } from "@/src/features/shared/lib/utils";
import {
  useActiveSection,
  type SectionId,
} from "@/src/features/portfolio/hooks/use-active-section";
import { BatmanMark } from "./batman-mark";
import { LocaleSwitcher } from "./locale-switcher";

const NAV_ITEMS: {
  id: SectionId;
  labelKey: "work" | "career" | "stack" | "about";
}[] = [
  { id: "trabajo", labelKey: "work" },
  { id: "trayectoria", labelKey: "career" },
  { id: "stack", labelKey: "stack" },
  { id: "sobre-mi", labelKey: "about" },
];

export function SiteHeader() {
  const dictionary = useDictionary();
  const activeSection = useActiveSection();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant/70 bg-surface-container/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between px-4 md:h-14 md:px-8">
        <div className="flex items-center gap-2">
          <div className="mr-1 flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-error/90" />
            <span className="size-2.5 rounded-full bg-tertiary-container/90" />
            <span className="size-2.5 rounded-full bg-primary/90" />
          </div>
          <a
            href="#trabajo"
            className="flex items-center font-mono text-xs font-medium tracking-tight transition-opacity hover:opacity-80 md:text-[13px]"
          >
            <span className="text-secondary">
              {portfolioData.handle}@portfolio
            </span>
            <span className="text-on-surface-variant">:</span>
            <span className="text-primary-container">~</span>
            <span className="text-on-surface-variant">$</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:gap-6">
          <nav
            className="hidden items-center gap-1 md:flex md:gap-2"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === "trabajo" && activeSection === "archivo");
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded px-1.5 py-1 font-mono text-xs transition-colors",
                    isActive
                      ? "font-bold text-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  {dictionary.nav[item.labelKey]}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 md:gap-2">
            <LocaleSwitcher />
            <a
              href="#sobre-mi"
              className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-90 md:size-9"
              aria-label={dictionary.nav.about}
            >
              <BatmanMark className="size-7 md:size-8" />
            </a>
          </div>
        </div>
      </div>

      <nav
        className="flex items-center gap-1 overflow-x-auto px-3 pb-2 md:hidden"
        aria-label="Sections"
      >
        {NAV_ITEMS.map((item, index) => {
          const isActive =
            activeSection === item.id ||
            (item.id === "trabajo" && activeSection === "archivo");
          return (
            <div key={item.id} className="flex items-center gap-1">
              {index > 0 ? (
                <span
                  className="font-mono text-xs text-outline-variant"
                  aria-hidden="true"
                >
                  /
                </span>
              ) : null}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded px-2 py-1 font-mono text-xs font-medium transition-colors",
                  isActive
                    ? "bg-surface-container font-bold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {dictionary.nav[item.labelKey]}
              </a>
            </div>
          );
        })}
      </nav>
    </header>
  );
}
