"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["trabajo", "archivo", "trayectoria", "stack", "sobre-mi"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(defaultId: SectionId = "trabajo") {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultId);

  useEffect(() => {
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The last sections are too short to reach the reading line, so the page bottom picks the last one.
      if (atBottom) return setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);

      const line = window.innerHeight * 0.3;
      let current: SectionId = defaultId;
      for (const id of SECTION_IDS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActiveSection(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [defaultId]);

  return activeSection;
}
