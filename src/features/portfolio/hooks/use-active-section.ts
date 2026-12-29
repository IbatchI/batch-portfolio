"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["trabajo", "archivo", "trayectoria", "stack", "sobre-mi"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// Several sections can share the page bottom on tall screens, so scroll position alone cannot tell which one was asked for.
let requestedSection: SectionId | undefined;

export function requestSection(id: string) {
  requestedSection = SECTION_IDS.find((sectionId) => sectionId === id);
}

// Archived projects are collapsed rows, so a link to one must also open it.
function openLinkedProject(id: string) {
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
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

      const maxScroll = document.documentElement.scrollHeight - viewportHeight;
      const sections = SECTION_IDS.flatMap((id) => {
        const element = document.getElementById(id);
        if (!element) return [];
        const top = element.getBoundingClientRect().top + window.scrollY;
        const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
        return [{ id, start: top - viewportHeight * 0.3, landing: top - margin }];
      });
      // Sections the page ends too soon to reach share the scroll left after the last reachable one.
      const reachable = sections.filter((section) => section.start < maxScroll);
      const last = reachable.at(-1);
      // Sharing starts after the landing point, so a jump to the last reachable one still highlights it.
      const shareFrom = last ? (last.landing < maxScroll ? last.landing : last.start) : 0;
      const share = (maxScroll - shareFrom) / (sections.length - reachable.length + 1);

      let current: SectionId = defaultId;
      sections.forEach(({ id, start }, index) => {
        const from =
          index < reachable.length
            ? start
            : shareFrom + share * (index - reachable.length + 1);
        if (window.scrollY >= from) current = id;
      });
      setActiveSection(current);
    }

    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = link.getAttribute("href")!.slice(1);
      requestSection(id);
      openLinkedProject(id);
      // Already at the bottom, the jump may not scroll, so no scroll event would follow.
      if (requestedSection) setActiveSection(requestedSection);
      // next/link does not scroll when the URL already has this hash.
      (id === "top" ? document.body : document.getElementById(id))?.scrollIntoView();
    }

    function onHashChange() {
      openLinkedProject(window.location.hash.slice(1));
    }

    // Switching language remounts this without a hash, and must keep the section already requested.
    if (window.location.hash) requestSection(window.location.hash.slice(1));
    onHashChange();
    update();
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [defaultId]);

  return activeSection;
}
