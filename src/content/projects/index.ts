import type { Project } from "../types";
import { afEcg } from "./af-ecg";
import { brainMetastasis } from "./brain-metastasis";
import { dealx } from "./dealx";
import { kneeMri } from "./knee-mri";
import { tallyx } from "./tallyx";
import { trustAdmet } from "./trust-admet";

/** Flagship case studies, in display order. */
export const projects: Project[] = [brainMetastasis, kneeMri, afEcg, trustAdmet, dealx, tallyx];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Previous and next case study, wrapping at the ends. */
export function neighbours(slug: string) {
  const i = projects.findIndex((project) => project.slug === slug);
  return {
    previous: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
