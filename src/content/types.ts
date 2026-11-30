/**
 * Shapes for everything in `src/content`. Components only lay this data out,
 * so a new project or a changed number never needs a component edit.
 */

export type LinkItem = { label: string; href: string };

export type DomainId = "medical-imaging" | "clinical-signals" | "molecular-ai" | "systems" | "applied-ml";

/** Before and after on one 0 to 1 scale (Dice, F1). */
export type PairsFigure = {
  kind: "pairs";
  title: string;
  legend: [before: string, after: string];
  rows: { label: string; from: number; to: number }[];
  note?: string;
};

/** Ranked values on one 0 to 1 scale (AUC, AUROC, Dice). */
export type BarsFigure = {
  kind: "bars";
  title: string;
  rows: { label: string; value: number; display?: string; highlight?: boolean }[];
  note?: string;
};

/** A small data table, for facts that are not a score. */
export type TableFigure = {
  kind: "table";
  title: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

/** A short ordered chain: A, then B, then C. */
export type StepsFigure = {
  kind: "steps";
  title: string;
  steps: { label: string; detail: string }[];
  note?: string;
};

export type Figure = PairsFigure | BarsFigure | TableFigure | StepsFigure;

export type Fact = { value: string; label: string };

export type Project = {
  slug: string;
  /** Two-digit position, shown on cards and case studies. */
  index: string;
  domain: DomainId;
  /** Full title, used as the case study heading. */
  title: string;
  /** Shorter title for the card. */
  cardTitle: string;
  /** One sentence. Card body and page lede. */
  summary: string;
  /** Short state marker: venue, "Ongoing", "Private beta". */
  status: string;
  year: string;
  /** Where the work happened: challenge, venue, product stage. */
  context: string;
  /** The single figure a card leads with. `from` renders as "from → value". */
  metric: { from?: string; value: string; label: string };
  /** Compact visual under the card metric. */
  cardFigure?: Figure;
  /** Stack tags. Clicking one filters flagships and archive together. */
  tags: string[];
  links: LinkItem[];
  /** Key numbers strip at the top of the case study. */
  facts: Fact[];
  problem: string[];
  approach: { title: string; body: string }[];
  results: { lede: string; figures: Figure[] };
  /** Optional second chapter (the brain metastasis follow-up study). */
  followUp?: { title: string; lede: string; figures: Figure[]; closing: string };
  /** What the work did not show. Reported as plainly as the results. */
  limits: string[];
  /** Paper figure, if the repository has one. */
  image?: { src: string; width: number; height: number; alt: string; caption: string };
};

export type ArchiveItem = {
  repo: string;
  name: string;
  domain: DomainId;
  description: string;
  tags: string[];
  year: string;
  href: string;
};
