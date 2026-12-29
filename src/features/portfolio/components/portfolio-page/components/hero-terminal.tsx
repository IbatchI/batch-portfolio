import Link from "next/link";
import {
  getArchiveProjects,
  portfolioData,
  type FlattenedProject,
} from "@/src/features/shared/lib/portfolio-data";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import type { TerminalDirectory } from "./terminal-input";
import { TerminalPrompt } from "./terminal-prompt";
import { TerminalWindow } from "./terminal-window";

type HeroTerminalProps = {
  dictionary: Dictionary;
  featured: FlattenedProject[];
};

function toDirectoryName(navLabel: string) {
  return navLabel.replace(/^~\//, "");
}

export function HeroTerminal({ dictionary, featured }: HeroTerminalProps) {
  const { nav, hero, sections } = dictionary;
  const workDirectories = [
    ...featured.map(({ slug }) => ({ id: slug, name: slug })),
    { id: "archivo", name: dictionary.hero.archiveDirectory },
  ];
  const foundLabel = dictionary.hero.directoriesFound.replace(
    "{count}",
    String(workDirectories.length)
  );
  const terminalDirectories: TerminalDirectory[] = [
    {
      id: "trabajo",
      label: toDirectoryName(nav.work),
      entries: workDirectories.map(({ id, name }) => ({ id, label: `${name}/` })),
    },
    {
      id: "trayectoria",
      label: toDirectoryName(nav.career),
      entries: portfolioData.experience.map(({ company }) => ({ label: company })),
    },
    {
      id: "stack",
      label: toDirectoryName(nav.stack),
      entries: portfolioData.skillsCatalog.map(({ name }) => ({ label: name })),
    },
    {
      id: "sobre-mi",
      label: toDirectoryName(nav.about),
      entries: [{ id: "sobre-mi", label: sections.aboutFile }],
    },
    {
      id: "archivo",
      label: hero.archiveDirectory,
      entries: getArchiveProjects().map(({ slug }) => ({ id: slug, label: `${slug}/` })),
    },
    ...hero.personal.map(({ directory, items }) => ({
      label: directory,
      entries: items.map((label) => ({ label })),
    })),
  ];

  return (
    <section className="w-full pt-2 md:pb-2 md:pt-4" aria-labelledby="hero-headline">
      <TerminalWindow
        title={
          <>
            <span className="md:hidden">{dictionary.hero.session} - 390x844</span>
            <span className="hidden md:inline">
              {dictionary.hero.session} - 1120x640
            </span>
          </>
        }
        meta="utf-8"
        className="bg-surface-container-high/70"
        bodyClassName="cursor-text space-y-3 font-mono text-sm md:space-y-4"
      >
        <div className="flex flex-wrap items-center gap-2" aria-hidden="true">
          <span className="font-bold text-secondary">{portfolioData.handle}</span>
          <span className="text-tertiary-fixed-dim">❯</span>
          <span className="font-medium text-primary">{dictionary.hero.whoami}</span>
        </div>

        <div className="max-w-[70ch] py-0.5 md:py-1">
          <h1
            id="hero-headline"
            className="mb-1.5 text-balance font-sans text-[26px] font-bold leading-8 tracking-tight text-on-surface md:mb-2 md:text-[40px] md:leading-[52px]"
          >
            {dictionary.hero.headline}
          </h1>
          <p className="text-balance font-sans text-lg font-semibold leading-7 text-secondary md:text-[28px] md:leading-[38px]">
            {dictionary.hero.subheadline}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-0.5" aria-hidden="true">
          <span className="font-bold text-secondary">{portfolioData.handle}</span>
          <span className="text-tertiary-fixed-dim">❯</span>
          <span className="font-medium text-primary">{dictionary.hero.lsWork}</span>
        </div>

        <div className="flex flex-col gap-3 pt-0.5">
          <ul className="grid grid-cols-2 gap-2">
            {workDirectories.map((directory, index) => (
              <li key={directory.id}>
                <Link
                  href={`#${directory.id}`}
                  className="flex min-h-10 items-center justify-between rounded border border-outline-variant/60 bg-surface-container-low/80 px-2.5 py-2 font-mono text-xs text-primary transition-colors hover:border-primary hover:bg-surface-variant"
                >
                  <span>{directory.name}/</span>
                  <span className="text-[10px] text-on-surface-variant" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-1 font-mono text-[11px] text-on-surface-variant">
            <span className="text-on-surface-variant/70">{foundLabel}</span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <svg
                className="size-3.5 shrink-0 text-primary-container"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M9.2 1.2 5.8 7.1h3.1L6.4 14.8l5.6-7.4H8.7L11.5 1.2H9.2Z" />
              </svg>
              <span>{dictionary.hero.ready}</span>
            </div>
          </div>
        </div>

        <TerminalPrompt
          handle={portfolioData.handle}
          directories={terminalDirectories}
          commandLabel={dictionary.hero.commandLabel}
          commandNotFound={dictionary.hero.commandNotFound}
          noSuchDirectory={dictionary.hero.noSuchDirectory}
          listOnly={dictionary.hero.listOnly}
        />
      </TerminalWindow>
    </section>
  );
}
