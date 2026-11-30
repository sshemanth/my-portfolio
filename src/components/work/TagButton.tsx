"use client";

import { cn } from "@/lib/cn";
import { useFilter } from "./FilterContext";

/** A stack tag that filters the case studies and the archive when pressed. */
export function TagButton({ tag }: { tag: string }) {
  const { tag: active, toggleTag } = useFilter();
  const pressed = active === tag;

  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => toggleTag(tag)}
      className={cn(
        "relative z-10 inline-flex h-7 items-center rounded-xs px-2 font-mono text-tag transition-colors duration-200 ease-swift",
        pressed ? "bg-accent-tint text-accent-ink" : "bg-fill text-ink-2 hover:text-ink",
      )}
    >
      <span className="sr-only">Filter by </span>
      {tag}
    </button>
  );
}

/** Shows the active stack filter with a way to clear it. Renders nothing when no tag is active. */
export function ActiveTag() {
  const { tag, clear } = useFilter();
  if (!tag) return null;

  return (
    <button
      type="button"
      onClick={clear}
      className="inline-flex h-9 items-center gap-2 rounded-sm bg-accent-tint px-3 text-small font-medium text-accent-ink"
    >
      <span>
        <span className="sr-only">Clear the filter. </span>Stack: {tag}
      </span>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </button>
  );
}
