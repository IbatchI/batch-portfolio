import { portfolioData } from "@/src/features/shared/lib/portfolio-data";
import type { Dictionary } from "@/src/features/shared/types/dictionaries";
import { CopyEmailButton } from "./copy-email-button";
import { SectionPrompt } from "./section-prompt";

type AboutCardProps = {
  dictionary: Dictionary;
};

export function AboutCard({ dictionary }: AboutCardProps) {
  return (
    <section
      id="sobre-mi"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-6"
      aria-labelledby="about-heading"
    >
      <SectionPrompt
        id="about-heading"
        path={dictionary.sections.aboutPrompt}
        command={dictionary.sections.aboutFile}
      />

      <div className="rounded-xl border border-outline-variant/60 bg-surface-container-high/60 p-4 shadow-md md:p-6">
        <div className="flex flex-col items-center gap-4 md:grid md:grid-cols-12 md:items-center md:gap-6">
          <div className="flex w-full justify-center md:col-span-4">
            <div
              className="flex h-36 w-full max-w-[200px] flex-col items-center justify-center rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-3 text-center md:h-56 md:w-48 md:border-solid md:p-4"
              aria-hidden="true"
            >
              <span className="font-sans text-4xl font-bold tracking-tight text-primary">
                {dictionary.about.monogram}
              </span>
              <span className="mt-2 font-mono text-xs font-medium text-secondary">
                {portfolioData.name} {portfolioData.lastName}
              </span>
              <span className="mt-1 font-mono text-[11px] text-outline">
                portrait.pending
              </span>
            </div>
          </div>

          <div className="w-full space-y-2 md:col-span-8 md:space-y-3">
            <p className="font-mono text-xs font-semibold text-tertiary-fixed-dim">
              {dictionary.about.role}
            </p>
            <p className="max-w-[70ch] text-pretty font-sans text-sm leading-relaxed text-on-surface md:text-base">
              {dictionary.about.bio}
            </p>

            <ul className="space-y-1 font-mono text-xs text-on-surface-variant">
              {dictionary.education.entries.map((entry) => (
                <li key={entry.title}>
                  <span className="text-secondary">{entry.title}</span>
                  <span className="text-outline"> · </span>
                  <span>{entry.institution}</span>
                  <span className="text-outline"> · </span>
                  <span>{entry.period}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-1 border-t border-outline-variant/40 pt-2 font-mono text-xs md:flex-row md:flex-wrap md:items-center md:gap-3 md:border-0 md:pt-1">
              <span className="font-medium text-primary">
                {dictionary.about.status}
              </span>
              <span className="hidden text-outline md:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-secondary">tz: {portfolioData.timezone}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 md:pt-2">
              <CopyEmailButton
                email={portfolioData.contact.email}
                copyLabel={dictionary.contact.copy}
                copiedLabel={dictionary.contact.copied}
              />
              <a
                href={portfolioData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-mono text-xs text-secondary transition-colors hover:text-on-surface"
              >
                {dictionary.contact.linkedin}
                <span className="sr-only"> {dictionary.nav.newTab}</span>
              </a>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-xs text-on-surface-variant transition-colors hover:text-secondary"
              >
                {portfolioData.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
