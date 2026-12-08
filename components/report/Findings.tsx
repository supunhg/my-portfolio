"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CLASSES, WORKS, classColor, type Work, type WorkClass } from "@/lib/work";
import { Terminal } from "./Terminal";

export function ClassTag({ cls }: { cls: WorkClass }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2">
      <span className="h-2.5 w-2.5" style={{ background: classColor(cls) }} />
      {cls}
    </span>
  );
}

function Preview({ work, pos }: { work: Work | null; pos: { x: number; y: number } }) {
  const visual = work && (work.image || work.command);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[340px] transition-opacity duration-150 md:block"
      style={{ transform: `translate(${pos.x + 24}px, ${pos.y - 110}px)`, opacity: visual ? 1 : 0 }}
    >
      {work && visual && (
        <div className="aspect-[3/2] overflow-hidden border border-ink bg-sheet shadow-[6px_6px_0_var(--ink)]">
          {work.image ? (
            <Image src={work.image} alt="" width={680} height={453} className="h-full w-full object-cover object-top" />
          ) : (
            <Terminal command={work.command!} title={work.title} />
          )}
        </div>
      )}
    </div>
  );
}

export function Findings() {
  const [filter, setFilter] = useState<WorkClass | "All">("All");
  const [hover, setHover] = useState<Work | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const fine = useRef(false);

  useEffect(() => {
    fine.current = window.matchMedia("(pointer: fine)").matches;
  }, []);

  const rows = WORKS.filter((w) => !w.featured && (filter === "All" || w.cls === filter));
  const count = (c: WorkClass) => WORKS.filter((w) => !w.featured && w.cls === c).length;

  return (
    <div onMouseLeave={() => setHover(null)}>
      {/* Class filter doubles as the legend */}
      <div role="toolbar" aria-label="Filter findings by class" className="flex flex-wrap gap-2">
        {(["All", ...CLASSES.map((c) => c.id).filter((c) => count(c) > 0)] as const).map((c) => {
          const on = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                on ? "border-ink bg-ink text-sheet" : "border-rule text-ink-2 hover:border-ink"
              }`}
            >
              {c !== "All" && <span className="h-2 w-2" style={{ background: classColor(c) }} />}
              {c}
              <span className={on ? "text-sheet/60" : "text-ink-3"}>{c === "All" ? WORKS.length - 1 : count(c)}</span>
            </button>
          );
        })}
      </div>

      {/* Register */}
      <div className="mt-6 border-t-2 border-ink">
        <div className="hidden grid-cols-[72px_1fr_150px_170px_24px] gap-6 border-b border-rule py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3 md:grid">
          <span>ID</span>
          <span>Finding</span>
          <span>Class</span>
          <span>Stack</span>
          <span />
        </div>
        <ul>
          {rows.map((w) => (
            <li key={w.slug} className="border-b border-rule">
              <Link
                href={`/work/${w.slug}`}
                onMouseEnter={() => fine.current && setHover(w)}
                onMouseMove={(e) => fine.current && setPos({ x: e.clientX, y: e.clientY })}
                className="group grid grid-cols-[56px_1fr_20px] items-baseline gap-x-4 gap-y-1 py-4 transition-colors hover:bg-paper/70 md:grid-cols-[72px_1fr_150px_170px_24px] md:gap-6"
              >
                <span className="font-mono text-[13px] text-ink-3 group-hover:text-signal">{w.id}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-medium leading-snug tracking-tight">
                    {w.title}
                    {w.subtitle && <span className="ml-2 font-serif text-base font-normal italic text-ink-3">{w.subtitle}</span>}
                  </span>
                  <span className="mt-0.5 block text-[15px] leading-snug text-ink-2">{w.summary}</span>
                </span>
                <span className="col-start-2 md:col-start-auto">
                  <ClassTag cls={w.cls} />
                </span>
                <span className="col-start-2 font-mono text-xs text-ink-3 md:col-start-auto">{w.lang}</span>
                <span className="col-start-3 row-start-1 text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-ink md:col-start-auto md:row-start-auto">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <Preview work={hover} pos={pos} />
    </div>
  );
}
