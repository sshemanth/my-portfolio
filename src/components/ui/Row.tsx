import type { ReactNode } from "react";

/** Index row: a mono label in the left margin, content on the 9-column measure, hairline above. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-hairline py-8 lg:grid-cols-12 lg:gap-6">
      <h3 className="eyebrow lg:col-span-3 lg:pt-1">{label}</h3>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </div>
  );
}
