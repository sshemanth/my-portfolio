"use client";

import { LayoutGroup, motion } from "motion/react";
import { domains, filterDomains } from "@/content/profile";
import { projects } from "@/content/projects";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";
import { useFilter, type DomainFilter } from "./FilterContext";
import { ActiveTag } from "./TagButton";

const options: { id: DomainFilter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  ...filterDomains.map((id) => ({
    id,
    label: domains[id],
    count: projects.filter((project) => project.domain === id).length,
  })),
];

/** Domain filter as a segmented control. The dark pill slides between options. */
export function FilterBar() {
  const { domain, tag, setDomain } = useFilter();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        role="group"
        aria-label="Filter case studies by domain"
        className="inline-flex flex-wrap gap-1 rounded-md border border-hairline bg-surface p-1"
      >
        <LayoutGroup id="domain-filter">
          {options.map((option) => {
            const active = tag === null && domain === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDomain(option.id)}
                className={cn(
                  "relative inline-flex h-9 items-center gap-2 rounded-sm px-3 text-small font-medium transition-colors duration-200 ease-swift",
                  active ? "text-white" : "text-ink-2 hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="pill"
                    transition={spring.layout}
                    className="absolute inset-0 rounded-sm bg-ink"
                  />
                )}
                <span className="relative">{option.label}</span>
                <span className={cn("relative font-mono text-tag", active ? "text-white/70" : "text-ink-3")}>
                  {option.count}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>
      <ActiveTag />
    </div>
  );
}
