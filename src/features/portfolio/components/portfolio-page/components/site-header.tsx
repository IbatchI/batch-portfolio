"use client";

import type { Locale } from "@/src/features/shared/lib/get-preferred-locale";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import { cn } from "@/src/features/shared/lib/utils";
import type { NavLabels } from "@/src/features/shared/types/dictionaries";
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

type SiteHeaderProps = {
  locale: Locale;
  nav: NavLabels;
};

export function SiteHeader({ locale, nav }: SiteHeaderProps) {
  const activeSection = useActiveSection();

  function isActive(id: SectionId) {
    return activeSection === id || (id === "trabajo" && activeSection === "archivo");
  }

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
            className="flex min-h-10 items-center font-mono text-xs font-medium tracking-tight transition-opacity hover:opacity-80 md:text-[13px]"
          >
            <span className="text-secondary">{portfolioData.handle}@portfolio</span>
            <span className="text-on-surface-variant">:</span>
            <span className="text-primary-container">~</span>
            <span className="text-on-surface-variant">$</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:gap-6">
          <nav className="hidden items-center gap-1 md:flex md:gap-2" aria-label={nav.primary}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive(item.id) ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded px-1.5 font-mono text-xs transition-colors",
                  isActive(item.id)
                    ? "font-bold text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {nav[item.labelKey]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <LocaleSwitcher
              locale={locale}
              labels={{ es: nav.localeEs, en: nav.localeEn }}
              label={nav.language}
            />
            <a
              href="#sobre-mi"
              className="inline-flex size-11 items-center justify-center transition-opacity hover:opacity-90"
              aria-label={nav.about}
            >
              <BatmanMark className="size-7 md:size-8" />
            </a>
          </div>
        </div>
      </div>

      <nav
        className="flex items-center gap-0.5 overflow-x-auto px-2.5 pb-1 [scrollbar-width:none] md:hidden"
        aria-label={nav.sections}
      >
        {NAV_ITEMS.map((item, index) => (
          <div key={item.id} className="flex items-center gap-0.5">
            {index > 0 ? (
              <span className="font-mono text-xs text-outline-variant" aria-hidden="true">
                /
              </span>
            ) : null}
            <a
              href={`#${item.id}`}
              aria-current={isActive(item.id) ? "location" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center whitespace-nowrap rounded px-1.5 font-mono text-xs font-medium transition-colors",
                isActive(item.id)
                  ? "bg-surface-container-high font-bold text-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              {nav[item.labelKey]}
            </a>
          </div>
        ))}
      </nav>
    </header>
  );
}
