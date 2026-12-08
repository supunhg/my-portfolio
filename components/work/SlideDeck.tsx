"use client";

import Image from "next/image";
import { useState } from "react";

const TOTAL = 10;

export function SlideDeck() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + TOTAL) % TOTAL);

  return (
    <div
      className="mt-4 max-w-[520px] outline-none"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="NIBM lab presentation"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="relative aspect-[1688/2110] w-full select-none overflow-hidden border border-rule bg-[#0b0d10]">
        <Image
          key={i}
          src={`/images/slides/slide-${i + 1}.jpg`}
          alt={`Slide ${i + 1} of ${TOTAL}`}
          fill
          sizes="520px"
          draggable={false}
          className="object-contain"
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <button type="button" onClick={() => go(-1)} className="text-ink-2 hover:text-ink" aria-label="Previous slide">
          ← Prev
        </button>
        <span className="tabular-nums text-ink-3" aria-live="polite">
          {i + 1} / {TOTAL}
        </span>
        <button type="button" onClick={() => go(1)} className="text-ink-2 hover:text-ink" aria-label="Next slide">
          Next →
        </button>
      </div>
    </div>
  );
}
