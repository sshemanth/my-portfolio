"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { Figure } from "@/components/charts/Figure";
import { Arrow } from "@/components/ui/Arrow";
import { Icon } from "@/components/ui/Icon";
import { domains } from "@/content/profile";
import type { Project } from "@/content/types";
import { spring } from "@/lib/motion";
import { TagButton } from "./TagButton";

/**
 * One case study in the bento grid. The whole card opens the case study (the
 * title link is stretched over it); the stack tags sit above that link.
 * Wide cards put the figure beside the text, decided by the card's own width.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { metric } = project;
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -2 }}
      transition={spring.card}
      className="group @container relative flex h-full flex-col rounded-md border border-hairline bg-surface p-6 transition-[border-color,box-shadow] duration-200 ease-swift hover:border-hairline-strong hover:shadow-lift"
    >
      <div className="grid flex-1 content-start gap-6 @3xl:grid-cols-2 @3xl:gap-10">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">
              <span className="text-ink">{project.index}</span>
              <span aria-hidden="true"> / </span>
              {domains[project.domain]}
            </p>
            <p className="rounded-xs border border-hairline px-2 py-1 font-mono text-tag whitespace-nowrap text-ink-2">
              {project.status}
            </p>
          </div>

          <p className="mt-8 font-mono text-metric text-ink">
            {metric.from && (
              <>
                <span className="text-ink-3">{metric.from}</span>
                <span className="text-ink-3">
                  <Arrow />
                </span>
                <span className="sr-only"> to </span>
              </>
            )}
            {metric.value}
          </p>
          <p className="mt-2 text-small text-ink-2">{metric.label}</p>

          <h3 className="mt-6 text-h3 text-balance">
            <Link href={`/work/${project.slug}/`} className="after:absolute after:inset-0 after:rounded-md">
              {project.cardTitle}
            </Link>
          </h3>
          <p className="mt-2 text-small text-pretty text-ink-2">{project.summary}</p>
        </div>

        {project.cardFigure && (
          <div className="border-t border-hairline pt-6 @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-10">
            <Figure figure={project.cardFigure} compact />
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-hairline pt-4">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag}>
              <TagButton tag={tag} />
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 text-small font-medium text-ink transition-colors duration-200 ease-swift group-hover:text-accent"
        >
          Case study
          <Icon name="arrow-right" className="transition-transform duration-200 ease-swift group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
