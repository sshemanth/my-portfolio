"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/content/projects";
import { spring } from "@/lib/motion";
import { countOf, numberWord } from "@/lib/words";
import { FilterBar } from "./FilterBar";
import { useFilter } from "./FilterContext";
import { ProjectCard } from "./ProjectCard";

type Span = 5 | 7 | 12;

const spanClass: Record<Span, string> = {
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "md:col-span-2 lg:col-span-12",
};

/** Asymmetric rows: 7 + 5, then 5 + 7, and so on. A card left alone takes the full row. */
function bentoSpans(count: number): Span[] {
  return Array.from({ length: count }, (_, i) => {
    if (count % 2 === 1 && i === count - 1) return 12;
    const evenRow = Math.floor(i / 2) % 2 === 0;
    const firstInRow = i % 2 === 0;
    return evenRow === firstInRow ? 7 : 5;
  });
}

const total = projects.length;
const systemsCount = projects.filter((project) => project.domain === "systems").length;

export function WorkSection() {
  const { domain, tag, clear } = useFilter();
  const visible = projects.filter((project) =>
    tag ? project.tags.includes(tag) : domain === "all" || project.domain === domain,
  );
  const spans = bentoSpans(visible.length);
  // Reduced motion: cards swap at once, with no fade and no slide.
  const reduce = useReducedMotion();
  const fade = reduce ? 0 : 0.2;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-hairline">
      <div className="shell py-16 lg:py-24">
        <SectionHeader id="work-title" label="01 Work" title={`${numberWord(total, true)} case studies, each with its limits stated.`}>
          <p className="measure mt-4 text-ink-2">
            {countOf(total - systemsCount, "research project", true)} and {countOf(systemsCount, "systems build")}. Every card
            leads with one measured result, and every case study ends with what the work did not show.
          </p>
        </SectionHeader>

        <div className="mt-10">
          <FilterBar />
        </div>

        <p role="status" className="sr-only">
          Showing {visible.length} of {total} case studies{tag ? ` built with ${tag}` : ""}.
        </p>

        <ul className="relative mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.li
                key={project.slug}
                layout={reduce ? false : "position"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.12 } }}
                transition={{ layout: spring.layout, opacity: { duration: fade } }}
                className={spanClass[spans[i]]}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {visible.length === 0 && (
          <div className="rounded-md border border-hairline bg-surface p-6">
            <p className="text-ink-2">No case study uses {tag}. It appears in the archive below.</p>
            <button type="button" onClick={clear} className="link mt-3 text-small font-medium">
              Show all {numberWord(total)} case studies
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
