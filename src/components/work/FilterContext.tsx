"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { DomainId } from "@/content/types";

export type DomainFilter = DomainId | "all";

type Filter = {
  domain: DomainFilter;
  tag: string | null;
  setDomain: (domain: DomainFilter) => void;
  toggleTag: (tag: string) => void;
  clear: () => void;
};

const FilterContext = createContext<Filter | null>(null);

/**
 * One filter for the home page. A domain narrows the case studies; a stack tag
 * narrows the case studies and the archive together. Only one is active at a time.
 */
export function FilterProvider({ children }: { children: ReactNode }) {
  const [domain, setDomainState] = useState<DomainFilter>("all");
  const [tag, setTag] = useState<string | null>(null);

  const value = useMemo<Filter>(
    () => ({
      domain,
      tag,
      setDomain: (next) => {
        setTag(null);
        setDomainState(next);
      },
      toggleTag: (next) => {
        setDomainState("all");
        setTag((current) => (current === next ? null : next));
      },
      clear: () => {
        setTag(null);
        setDomainState("all");
      },
    }),
    [domain, tag],
  );

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilter() {
  const filter = useContext(FilterContext);
  if (!filter) throw new Error("useFilter must be used inside <FilterProvider>");
  return filter;
}
