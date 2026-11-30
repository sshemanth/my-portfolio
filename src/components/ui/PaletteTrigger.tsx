"use client";

import { useSyncExternalStore } from "react";
import { openPalette } from "@/lib/events";
import { Icon } from "./Icon";

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform);

/** Opens the command palette. On phones it doubles as the menu. */
export function PaletteTrigger() {
  // Server and first paint assume a Mac; the real platform is read after hydration.
  const apple = useSyncExternalStore(subscribe, isApple, () => true);

  return (
    <button
      type="button"
      onClick={openPalette}
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K"
      className="inline-flex h-9 items-center gap-2 rounded-sm border border-hairline-strong bg-surface pr-2 pl-2.5 text-small text-ink-2 transition-colors duration-200 ease-swift hover:border-ink hover:text-ink"
    >
      <Icon name="search" />
      <span className="md:hidden">Menu</span>
      <span className="hidden md:inline">Search</span>
      <kbd aria-hidden="true" className="hidden rounded-xs bg-fill px-1.5 py-1 font-mono text-tag text-ink-2 md:inline">
        {apple ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}
