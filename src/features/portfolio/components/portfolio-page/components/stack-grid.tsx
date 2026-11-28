import { useDictionary } from "@/src/features/shared/components/dictionary-provider";
import {
  getSkillNames,
  portfolioData,
} from "@/src/features/shared/lib/portfolio-data";
import { SectionPrompt } from "./section-prompt";

const GROUP_KEYS = ["web", "mobile", "data", "tooling"] as const;

export function StackGrid() {
  const dictionary = useDictionary();

  return (
    <section
      id="stack"
      className="w-full scroll-mt-28 space-y-3 md:scroll-mt-20 md:space-y-6"
      aria-labelledby="stack-heading"
    >
      <div>
        <SectionPrompt
          path={dictionary.sections.stackPrompt}
          command="ls"
          args="-la"
        />
        <h2 id="stack-heading" className="sr-only">
          {dictionary.sections.stackPrompt}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {GROUP_KEYS.map((key, index) => {
          const ids = portfolioData.stackGroups[key];
          const names = getSkillNames(ids);

          return (
            <div
              key={key}
              className="space-y-1.5 rounded-xl border border-outline-variant/60 bg-surface-container-high/60 p-3.5 shadow-md md:space-y-2 md:p-4"
            >
              <div className="flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                <span>{dictionary.stack.groups[key]}</span>
                <span className="text-[10px] text-outline md:text-xs">
                  dir/0{index + 1}
                </span>
              </div>
              <p className="font-sans text-xs leading-relaxed text-on-surface-variant md:text-base">
                {names.join(", ")}.
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
