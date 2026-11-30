import type { ReactNode } from "react";

/** Section opener: mono label in the left margin, heading on the 9-column measure. */
export function SectionHeader({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
      <p className="eyebrow lg:col-span-3 lg:pt-2">{label}</p>
      <div className="lg:col-span-9">
        <h2 id={id} className="max-w-[24ch] text-h2 text-balance">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
