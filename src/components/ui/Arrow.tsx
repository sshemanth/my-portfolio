import { Fragment, type ReactNode } from "react";

/** A drawn arrow, so "before → after" looks the same in every font and on every system. */
export function Arrow() {
  return (
    <svg
      viewBox="0 0 20 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mx-[0.3em] inline-block h-[0.5em] w-[0.85em] align-middle"
    >
      <path d="M1 6h17M13 1l5 5-5 5" />
    </svg>
  );
}

/** Render a string, replacing each " → " with the drawn arrow and a spoken "to". */
export function withArrows(text: string): ReactNode {
  const parts = text.split(" → ");
  if (parts.length === 1) return text;
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          <Arrow />
          <span className="sr-only"> to </span>
        </>
      )}
      {part}
    </Fragment>
  ));
}
