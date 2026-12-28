"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["trabajo", "archivo", "trayectoria", "stack", "sobre-mi"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// Several sections can share the page bottom on tall screens, so scroll position alone cannot tell which one was asked for.
let requestedSection: SectionId | undefined;

export function requestSection(id: string) {
  requestedSection = SECTION_IDS.find((sectionId) => sectionId === id);
}

export function useActiveSection(defaultId: SectionId = "trabajo") {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultId);

  useEffect(() => {
    function update() {
      // innerHeight shrinks while the on-screen keyboard is open, which would misplace the reading line.
      const viewportHeight = Math.max(
        window.innerHeight,
        document.documentElement.clientHeight
      );
      const atBottom =
        viewportHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The last sections are too short to reach the reading line, so the page bottom picks the requested or last one.
      if (atBottom) {
        return setActiveSection(requestedSection ?? SECTION_IDS[SECTION_IDS.length - 1]);
      }
      requestedSection = undefined;

      const line = viewportHeight * 0.3;
      let current: SectionId = defaultId;
      for (const id of SECTION_IDS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActiveSection(current);
    }

    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = link.getAttribute("href")!.slice(1);
      requestSection(id);
      // Already at the bottom, the jump may not scroll, so no scroll event would follow.
      if (requestedSection) setActiveSection(requestedSection);
      // next/link does not scroll when the URL already has this hash.
      (id === "top" ? document.body : document.getElementById(id))?.scrollIntoView();
    }

    // Switching language remounts this without a hash, and must keep the section already requested.
    if (window.location.hash) requestSection(window.location.hash.slice(1));
    update();
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [defaultId]);

  return activeSection;
}
