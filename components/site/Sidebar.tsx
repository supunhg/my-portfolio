"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, PROFILE } from "@/lib/work";
import { useFilter } from "./FilterContext";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { query, setQuery, results } = useFilter();
  const [open, setOpen] = useState(false);

  // Close the mobile panel whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  const onSearch = (value: string) => {
    setQuery(value);
    if (pathname !== "/") router.push("/");
  };

  const linkCls = (active: boolean) =>
    `block py-[3px] transition-colors ${active ? "text-accent" : "text-fg hover:text-accent"}`;

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-panel px-5 lg:hidden">
        <Link href="/" className="font-semibold tracking-tight">
          {PROFILE.name}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-index"
          className="text-sm text-muted hover:text-fg"
        >
          {open ? "Close" : "Index"}
        </button>
      </header>

      <aside
        id="site-index"
        className={`${open ? "block" : "hidden"} fixed inset-x-0 top-14 bottom-0 z-20 overflow-y-auto border-line bg-panel lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[var(--sidebar)] lg:shrink-0 lg:border-r`}
      >
        <div className="flex min-h-full flex-col px-6 py-6 lg:py-8">
          <div className="hidden lg:block">
            <Link href="/" className="block text-[22px] font-semibold leading-tight tracking-tight">
              {PROFILE.name}
            </Link>
            <p className="mt-1 text-sm text-muted">{PROFILE.role}</p>
          </div>

          <p className="mt-0 text-sm leading-relaxed text-muted lg:mt-5">{PROFILE.intro}</p>

          <nav aria-label="Primary" className="mt-6 text-[15px]">
            <Link href="/" className={linkCls(pathname === "/")}>
              Work
            </Link>
            <Link href="/about" className={linkCls(pathname === "/about")}>
              About
            </Link>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className={linkCls(false)}>
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className={linkCls(false)}>
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className={linkCls(false)}>
              Email
            </a>
          </nav>

          <label className="mt-7 block">
            <span className="sr-only">Filter projects</span>
            <input
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Filter"
              className="w-full rounded-none border-0 border-b border-line bg-transparent pb-1.5 text-[15px] placeholder:text-faint focus:border-fg focus:outline-none"
            />
          </label>

          <div className="mt-6 space-y-6 pb-8 text-[15px]">
            {CATEGORIES.map((cat) => {
              const items = results.filter((w) => w.category === cat);
              if (!items.length) return null;
              return (
                <section key={cat}>
                  <h2 className="mb-1.5 text-xs font-medium uppercase tracking-[0.08em] text-faint">{cat}</h2>
                  <ul>
                    {items.map((w) => (
                      <li key={w.slug}>
                        <Link href={`/work/${w.slug}`} className={linkCls(pathname === `/work/${w.slug}`)}>
                          {w.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
            {!results.length && <p className="text-sm text-muted">Nothing matches “{query}”.</p>}
          </div>

          <p className="mt-auto pt-6 text-xs text-faint">
            {PROFILE.location} · © {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  );
}
