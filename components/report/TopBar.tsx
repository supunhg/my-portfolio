import Link from "next/link";
import { PROFILE } from "@/lib/work";
import { MobileMenu } from "./MobileMenu";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 py-2">
          <span className="grid h-7 w-7 place-items-center bg-ink font-mono text-[11px] font-medium text-sheet">SH</span>
          <span className="truncate text-[15px] font-medium tracking-tight sm:text-base">{PROFILE.name}</span>
        </Link>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-3 text-sm md:gap-6">
          {[
            ["Findings", "/#findings"],
            ["Arsenal", "/#arsenal"],
            ["Credentials", "/#credentials"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="hidden text-ink-2 transition-colors hover:text-ink md:inline">
              {label}
            </Link>
          ))}
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hidden text-ink-2 transition-colors hover:text-ink md:inline">
            GitHub
          </a>
          <Link href="/#contact" className="flex h-9 items-center bg-ink px-4 text-sheet transition-colors hover:bg-signal">
            Contact
          </Link>
          <MobileMenu />
        </nav>
      </div>
    </header>
  );
}

export function EndOfReport() {
  return (
    <footer className="border-t border-rule px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 text-center sm:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-3">— End of report —</p>
      <p className="mt-3 text-xs text-ink-3">
        © {new Date().getFullYear()} {PROFILE.name} · Set in IBM Plex · Built with Next.js and three.js
      </p>
    </footer>
  );
}
