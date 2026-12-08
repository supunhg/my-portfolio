"use client";

import { useEffect, useState } from "react";

export const SECTIONS = [
  { id: "summary", no: "00", title: "Summary" },
  { id: "engagement", no: "01", title: "Engagement" },
  { id: "findings", no: "02", title: "Findings" },
  { id: "arsenal", no: "03", title: "Arsenal" },
  { id: "credentials", no: "04", title: "Credentials" },
  { id: "contact", no: "05", title: "Contact" },
];

export function Toc() {
  const [active, setActive] = useState("summary");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Contents" className="sticky top-24 hidden self-start lg:block">
      <p className="kicker mb-4">Contents</p>
      <ol className="space-y-1.5 font-mono text-[13px]">
        {SECTIONS.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={`group flex items-center gap-3 py-0.5 transition-colors ${on ? "text-ink" : "text-ink-3 hover:text-ink"}`}
              >
                <span className={on ? "text-signal" : ""}>{s.no}</span>
                <span className={`h-px transition-all ${on ? "w-6 bg-signal" : "w-3 bg-rule group-hover:w-5"}`} />
                <span>{s.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
