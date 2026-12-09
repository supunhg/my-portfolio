"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const TOTAL = 10;

export function SlideDeck() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + TOTAL) % TOTAL);
  const touch = useRef<{ x: number; y: number } | null>(null);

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
      <div
        className="relative aspect-[1688/2110] w-full touch-pan-y select-none overflow-hidden border border-rule bg-[#0b0d10]"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = e.changedTouches[0].clientX - start.x;
          const dy = e.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
        }}
      >
        <Image
          key={i}
          src={`/images/slides/slide-${i + 1}.jpg`}
          alt={`Slide ${i + 1} of ${TOTAL}`}
          fill
          sizes="(min-width:560px) 520px, 100vw"
          draggable={false}
          className="object-contain"
        />
      </div>
      <div className="mt-1 flex items-center justify-between text-sm">
        <button type="button" onClick={() => go(-1)} className="-ml-2 h-11 px-2 text-ink-2 hover:text-ink" aria-label="Previous slide">
          ← Prev
        </button>
        <span className="tabular-nums text-ink-3" aria-live="polite">
          {i + 1} / {TOTAL}
        </span>
        <button type="button" onClick={() => go(1)} className="-mr-2 h-11 px-2 text-ink-2 hover:text-ink" aria-label="Next slide">
          Next →
        </button>
      </div>
    </div>
  );
}
