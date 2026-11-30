"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { copyText, OPEN_PALETTE, toast } from "@/lib/events";
import { groups, search, type Command } from "./commands";

/**
 * Command palette on Cmd+K or Ctrl+K. A native modal <dialog> supplies the focus
 * trap, Escape and the inert page; the list follows the ARIA combobox pattern,
 * so focus stays in the input while the arrow keys move the active option.
 */
export function CommandPalette() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  const results = search(query);
  const current = results[Math.min(active, results.length - 1)];

  const open = useCallback(() => {
    const element = dialog.current;
    if (!element || element.open) return;
    setQuery("");
    setActive(0);
    element.showModal();
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else open();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, open);
    };
  }, [open]);

  useEffect(() => {
    document.getElementById(`${listId}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  function run(command: Command) {
    dialog.current?.close();
    const action = command.run;
    if (action.kind === "route") router.push(action.href);
    else if (action.kind === "open") window.open(action.href, "_blank", "noopener,noreferrer");
    else if (action.kind === "mail") window.location.assign(action.href);
    else void copyText(action.text).then((ok) => toast(ok ? action.message : "Copying is blocked in this browser."));
  }

  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (Math.min(index, results.length - 1) + step + results.length) % results.length);
    } else if (event.key === "Enter" && current) {
      event.preventDefault();
      run(current);
    }
  }

  /** A click that lands on the dialog itself is a click on the backdrop. */
  function onBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <dialog ref={dialog} aria-label="Command palette" className="palette" onClick={onBackdrop} data-no-print>
      <div className="flex max-h-[min(32rem,76vh)] flex-col">
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <Icon name="search" className="shrink-0 text-ink-3" />
          <input
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={current ? optionId(results.indexOf(current)) : undefined}
            aria-autocomplete="list"
            aria-label="Search pages, case studies and actions"
            placeholder="Search pages, case studies and actions"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            className="h-14 min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-ink-3"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex h-7 items-center rounded-xs bg-fill px-2 font-mono text-tag text-ink-2 transition-colors duration-200 ease-swift hover:text-ink"
          >
            <span aria-hidden="true">Esc</span>
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div id={listId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto p-2">
          {groups.map((group) => {
            const items = results.filter((command) => command.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} role="group" aria-label={group} className="pb-2 last:pb-0">
                <p aria-hidden="true" className="eyebrow px-3 pt-3 pb-2">
                  {group}
                </p>
                {items.map((command) => {
                  const index = results.indexOf(command);
                  const selected = command === current;
                  return (
                    <div
                      key={command.id}
                      id={optionId(index)}
                      role="option"
                      aria-selected={selected}
                      onMouseMove={() => setActive(index)}
                      onClick={() => run(command)}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-sm px-3 py-2 text-small",
                        selected ? "bg-fill text-ink" : "text-ink-2",
                      )}
                    >
                      <span className="min-w-0 truncate">{command.label}</span>
                      <span className={cn("shrink-0 font-mono text-tag", selected ? "text-accent" : "text-ink-3")}>
                        {command.hint}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {results.length === 0 && <p className="px-3 py-8 text-center text-small text-ink-2">Nothing matches “{query}”.</p>}
        </div>

        <p role="status" className="sr-only">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>

        <p aria-hidden="true" className="hidden items-center gap-4 border-t border-hairline px-4 py-2.5 font-mono text-tag text-ink-3 sm:flex">
          <span>↑↓ move</span>
          <span>Enter select</span>
          <span>Esc close</span>
        </p>
      </div>
    </dialog>
  );
}
