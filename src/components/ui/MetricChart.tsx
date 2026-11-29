import type { Chart } from "@/content/site";

/** Research results as readable numerical tables, without graphical bars. */
export function MetricChart({ chart }: { chart: Chart }) {
  return (
    <div className="metric-table-wrap">
      <table className="metric-table">
        <caption>{chart.title}</caption>
        {chart.kind === "pairs" ? (
          <>
            <thead><tr><th scope="col">Metric</th><th scope="col">{chart.legend[0]}</th><th scope="col">{chart.legend[1]}</th></tr></thead>
            <tbody>{chart.rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.from.toFixed(3)}</td><td>{r.to.toFixed(3)}</td></tr>)}</tbody>
          </>
        ) : (
          <>
            <thead><tr><th scope="col">Metric</th><th scope="col">Result</th></tr></thead>
            <tbody>{chart.rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.display}</td></tr>)}</tbody>
          </>
        )}
      </table>
    </div>
  );
}
