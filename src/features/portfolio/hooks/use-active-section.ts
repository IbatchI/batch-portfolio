"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["trabajo", "archivo", "trayectoria", "stack", "sobre-mi"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(defaultId: SectionId = "trabajo") {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultId);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const top = visible[0];
        if (top?.target.id) {
          setActiveSection(top.target.id as SectionId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

export { SECTION_IDS };
