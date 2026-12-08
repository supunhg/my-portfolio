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

        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          {[
            ["Findings", "/#findings"],
            ["Arsenal", "/#arsenal"],
            ["Credentials", "/#credentials"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="hidden text-ink-2 transition-colors hover:text-ink md:inline">
              {label}
            </Link>
          ))}
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-ink-2 transition-colors hover:text-ink">
            GitHub
          </a>
          <Link href="/#contact" className="bg-ink px-4 py-1.5 text-sheet transition-colors hover:bg-signal">
            Contact
          </Link>
        </nav>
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
