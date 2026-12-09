"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a href={`mailto:${email}`} className="min-w-0 break-words text-[clamp(1.1rem,4.6vw,1.85rem)] font-medium tracking-tight underline decoration-rule decoration-2 underline-offset-[6px] hover:text-signal hover:decoration-signal">
        {email}
      </a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="flex h-11 items-center border border-ink px-4 font-mono sm:h-auto sm:px-3 sm:py-1.5 text-xs uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-sheet"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
