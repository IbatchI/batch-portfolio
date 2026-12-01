import { Instagram, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/src/features/shared/lib/portfolio-data";

const SOCIALS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: portfolioData.contact.linkedinUrl,
    external: true,
    Icon: Linkedin,
  },
  {
    id: "gmail",
    label: "Gmail",
    href: `mailto:${portfolioData.contact.email}`,
    external: false,
    Icon: Mail,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: portfolioData.contact.instagramUrl,
    external: true,
    Icon: Instagram,
  },
] as const;

type SiteFooterProps = {
  newTabLabel: string;
};

export function SiteFooter({ newTabLabel }: SiteFooterProps) {
  return (
    <footer className="w-full border-t border-outline-variant/60 bg-surface-container-low">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-6">
        <p className="font-sans text-sm font-medium text-on-surface">
          {portfolioData.fullName}
        </p>
        <ul className="flex flex-wrap items-center gap-1">
          {SOCIALS.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-11 items-center gap-1.5 rounded px-2 font-mono text-xs text-on-surface-variant transition-colors hover:text-secondary"
              >
                <social.Icon className="size-4 shrink-0" aria-hidden="true" />
                {social.label}
                {social.external ? (
                  <span className="sr-only"> {newTabLabel}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
