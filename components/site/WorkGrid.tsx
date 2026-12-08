"use client";

import Link from "next/link";
import Image from "next/image";
import type { Work } from "@/lib/work";
import { useFilter } from "./FilterContext";

export function TerminalCard({ command, large = false }: { command: string; large?: boolean }) {
  return (
    <div className="flex h-full w-full items-center bg-[var(--term)] px-[8%] font-mono text-[#e8e8e8]">
      <p className={large ? "text-base sm:text-xl" : "text-[13px] sm:text-sm"}>
        <span className="select-none text-[#ff5a1f]">$ </span>
        {command}
        <span className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-[#e8e8e8]/80" />
      </p>
    </div>
  );
}

function Tile({ work, priority }: { work: Work; priority: boolean }) {
  return (
    <Link href={`/work/${work.slug}`} className="group block border-b border-r border-line bg-bg">
      <div className="relative aspect-[3/2] overflow-hidden bg-tile">
        {work.image ? (
          <Image
            src={work.image}
            alt=""
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(min-width: 1800px) 25vw, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <TerminalCard command={work.command ?? work.title} />
        )}
      </div>
      <div className="flex items-baseline justify-between gap-4 px-4 pb-5 pt-3">
        <div className="min-w-0">
          <h3 className="truncate font-medium text-fg transition-colors group-hover:text-accent">{work.title}</h3>
          <p className="mt-0.5 line-clamp-2 text-sm text-muted">{work.summary}</p>
        </div>
        <span className="shrink-0 text-xs text-faint">{work.category}</span>
      </div>
    </Link>
  );
}

export function WorkGrid() {
  const { results, query, setQuery } = useFilter();

  if (!results.length) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-muted">
        <p>No projects match “{query}”.</p>
        <button type="button" onClick={() => setQuery("")} className="text-fg underline underline-offset-4">
          Clear filter
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 min-[1800px]:grid-cols-4">
      {results.map((w, i) => (
        <Tile key={w.slug} work={w} priority={i < 3} />
      ))}
    </div>
  );
}
