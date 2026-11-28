import { portfolioData } from "@/src/features/shared/lib/portfolio-data";

type SiteFooterProps = {
  newTabLabel: string;
};

export function SiteFooter({ newTabLabel }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-outline-variant/60 bg-surface-container-low">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-4 py-5 md:flex-row md:items-center md:justify-between md:gap-3 md:px-8 md:py-6">
        <div className="flex items-center justify-between gap-3 md:justify-start">
          <div
            className="flex items-center font-mono text-xs text-on-surface-variant"
            aria-hidden="true"
          >
            <span className="text-secondary">{portfolioData.handle}@portfolio</span>
            <span>:</span>
            <span className="font-bold text-primary-container">~</span>
            <span className="mr-1">$</span>
            <span className="animate-cursor font-bold text-primary">█</span>
          </div>
          <span className="font-mono text-[11px] text-on-surface-variant/70 md:ml-2 md:text-xs">
            {portfolioData.name} — {year}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-outline-variant/30 font-mono text-[11px] md:justify-end md:border-0 md:text-xs">
          <a
            href={portfolioData.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center text-on-surface-variant transition-colors hover:text-secondary"
          >
            {portfolioData.contact.linkedin}
            <span className="sr-only"> {newTabLabel}</span>
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="inline-flex min-h-10 items-center text-on-surface-variant transition-colors hover:text-secondary"
          >
            {portfolioData.contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
