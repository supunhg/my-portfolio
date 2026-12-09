"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PROFILE } from "@/lib/work";
import { SECTIONS } from "./Toc";

/** Full-width section menu for small screens. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
      >
        <span className="relative block h-3 w-5" aria-hidden>
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            hidden={!open}
            className="fixed inset-x-0 bottom-0 top-14 z-20 overflow-y-auto overscroll-contain border-t border-rule bg-paper px-5 pb-[max(2rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <nav aria-label="Sections">
              <ol className="divide-y divide-rule border-b border-rule">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/#${s.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4 text-2xl font-semibold tracking-tight active:text-signal"
                    >
                      <span className="font-mono text-sm font-normal text-signal">
                        §{s.no}
                      </span>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-6 grid grid-cols-2 gap-2 font-mono text-xs uppercase tracking-[0.08em]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-between border border-ink px-4"
              >
                GitHub <span aria-hidden>↗</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-between border border-ink px-4"
              >
                LinkedIn <span aria-hidden>↗</span>
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
