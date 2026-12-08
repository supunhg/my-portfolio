import Link from "next/link";
import { PROFILE } from "@/lib/work";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center bg-ink font-mono text-[11px] font-medium text-sheet">SH</span>
          <span className="hidden font-medium tracking-tight sm:inline">{PROFILE.name}</span>
        </Link>

        <div className="flex items-center gap-5 font-mono text-[12px] uppercase tracking-[0.08em]">
          <span className="hidden items-center gap-2 border border-ink px-2 py-0.5 text-ink md:flex">
            <span className="h-1.5 w-1.5 bg-signal" /> Classification: Public
          </span>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-ink-2 hover:text-ink">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hidden text-ink-2 hover:text-ink sm:inline">
            LinkedIn
          </a>
          <Link href="/#contact" className="bg-ink px-3 py-1.5 text-sheet transition-colors hover:bg-signal">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}

export function EndOfReport() {
  return (
    <footer className="border-t border-rule px-6 py-10 text-center sm:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-3">— End of report —</p>
      <p className="mt-3 text-xs text-ink-3">
        © {new Date().getFullYear()} {PROFILE.name} · Set in IBM Plex · Built with Next.js and three.js
      </p>
    </footer>
  );
}
