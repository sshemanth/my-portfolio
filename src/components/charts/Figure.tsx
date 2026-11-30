import type { BarsFigure, Figure as FigureData, PairsFigure, StepsFigure, TableFigure } from "@/content/types";
import { Arrow } from "@/components/ui/Arrow";
import { cn } from "@/lib/cn";

/** Scores on this site are all on a 0 to 1 scale, so bar width is the value itself. */
const width = (value: number) => `${Math.round(value * 1000) / 10}%`;
const score = (value: number) => value.toFixed(3);

function Pairs({ figure }: { figure: PairsFigure }) {
  const [before, after] = figure.legend;
  return (
    <>
      <ul aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 text-small text-ink-2">
        <li className="inline-flex items-center gap-2">
          <span className="h-1 w-4 rounded-full bg-ink-3/50" />
          {before}
        </li>
        <li className="inline-flex items-center gap-2">
          <span className="h-1 w-4 rounded-full bg-accent" />
          {after}
        </li>
      </ul>
      <ul className="mt-4 space-y-3">
        {figure.rows.map((row) => (
          <li key={row.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-small text-ink-2">{row.label}</span>
              <span className="font-mono text-small whitespace-nowrap">
                <span className="sr-only">{before}: </span>
                <span className="text-ink-2">{score(row.from)}</span>
                <span className="text-ink-3">
                  <Arrow />
                </span>
                <span className="sr-only">, {after}: </span>
                <span className="text-accent">{score(row.to)}</span>
              </span>
            </div>
            <div aria-hidden="true" className="mt-1.5 space-y-0.5">
              <div className="h-1 rounded-full bg-fill">
                <div className="h-full rounded-full bg-ink-3/50" style={{ width: width(row.from) }} />
              </div>
              <div className="h-1 rounded-full bg-fill">
                <div className="h-full rounded-full bg-accent" style={{ width: width(row.to) }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Bars({ figure }: { figure: BarsFigure }) {
  return (
    <ul className="space-y-3">
      {figure.rows.map((row) => (
        <li key={row.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className={cn("text-small", row.highlight ? "font-medium text-ink" : "text-ink-2")}>{row.label}</span>
            <span className={cn("font-mono text-small whitespace-nowrap", row.highlight ? "text-accent" : "text-ink")}>
              {row.display ?? score(row.value)}
            </span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-1 rounded-full bg-fill">
            <div
              className={cn("h-full rounded-full", row.highlight ? "bg-accent" : "bg-ink-3/50")}
              style={{ width: width(row.value) }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A cell that is only a number: set in mono, and right-aligned when its whole column is numeric. */
const numeric = /^[\d.,%±\s-]+$/;

function Table({ figure }: { figure: TableFigure }) {
  const isNumeric = figure.columns.map((_, col) => col > 0 && figure.rows.every((row) => numeric.test(row[col])));
  return (
    <div role="region" aria-label={figure.title} tabIndex={0} className="-mx-1 overflow-x-auto px-1">
      <table className="w-full border-collapse text-left text-small">
        <thead>
          <tr>
            {figure.columns.map((column, col) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "border-b border-hairline-strong pb-2 align-bottom font-medium text-ink-2",
                  col > 0 && "pl-4",
                  isNumeric[col] && "text-right",
                )}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {figure.rows.map((row) => (
            <tr key={row[0]} className="border-b border-hairline last:border-b-0">
              {row.map((cell, col) =>
                col === 0 ? (
                  <th key={col} scope="row" className="py-2.5 pr-2 align-top font-normal text-ink">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={col}
                    className={cn(
                      "py-2.5 pl-4 align-top",
                      isNumeric[col] && "text-right",
                      numeric.test(cell) ? "font-mono whitespace-nowrap text-ink" : "text-ink-2",
                    )}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ figure, compact }: { figure: StepsFigure; compact: boolean }) {
  return (
    <ol
      className={cn(
        "grid gap-x-4 gap-y-4",
        compact ? "@sm:grid-cols-3" : "sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]",
      )}
    >
      {figure.steps.map((step, i) => (
        <li key={step.label} className="border-t border-hairline-strong pt-3">
          <p className="font-mono text-tag text-ink-3">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-2 text-small font-medium text-ink">{step.label}</p>
          <p className="mt-1 text-small text-ink-2">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * One figure: a before/after chart, ranked bars, a table or a short chain of steps.
 * `compact` drops the frame and the note, for use inside a project card.
 */
export function Figure({ figure, compact = false }: { figure: FigureData; compact?: boolean }) {
  return (
    <figure className={cn("min-w-0", !compact && "rounded-md border border-hairline bg-surface p-6")}>
      <figcaption className="eyebrow">{figure.title}</figcaption>
      <div className="mt-4">
        {figure.kind === "pairs" && <Pairs figure={figure} />}
        {figure.kind === "bars" && <Bars figure={figure} />}
        {figure.kind === "table" && <Table figure={figure} />}
        {figure.kind === "steps" && <Steps figure={figure} compact={compact} />}
      </div>
      {figure.note && !compact && <p className="mt-4 border-t border-hairline pt-4 text-small text-ink-2">{figure.note}</p>}
    </figure>
  );
}
