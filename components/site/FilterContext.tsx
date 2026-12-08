"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { WORKS, type Work } from "@/lib/work";

interface FilterState {
  query: string;
  setQuery: (q: string) => void;
  results: Work[];
}

const FilterContext = createContext<FilterState | null>(null);

function matches(work: Work, q: string) {
  if (!q) return true;
  const hay = [work.title, work.category, work.summary, ...work.stack].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => hay.includes(term));
}

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => WORKS.filter((w) => matches(w, query.trim())), [query]);
  const value = useMemo(() => ({ query, setQuery, results }), [query, results]);
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilter must be used inside FilterProvider");
  return ctx;
}
