import type { Figure as FigureData } from "@/content/types";
import { Figure } from "./Figure";

/** Figures that need the full row: wide tables, text-heavy tables and long step chains. */
function isWide(figure: FigureData) {
  if (figure.kind === "steps") return figure.steps.length >= 4;
  if (figure.kind === "table") return figure.columns.length >= 4 || figure.rows.some((row) => row.some((cell) => cell.length > 40));
  return false;
}

/** Pair narrow figures side by side. A narrow figure with no partner takes the full row. */
function fullWidth(figures: FigureData[]) {
  const full = figures.map(isWide);
  let i = 0;
  while (i < figures.length) {
    if (full[i]) i += 1;
    else if (i + 1 < figures.length && !full[i + 1]) i += 2;
    else {
      full[i] = true;
      i += 1;
    }
  }
  return full;
}

export function FigureGrid({ figures }: { figures: FigureData[] }) {
  const full = fullWidth(figures);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {figures.map((figure, i) => (
        <div key={figure.title} className={full[i] ? "min-w-0 lg:col-span-2" : "min-w-0"}>
          <Figure figure={figure} />
        </div>
      ))}
    </div>
  );
}
