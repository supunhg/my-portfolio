"use client";

import { useEffect, useRef, useState } from "react";

/** Text that starts redacted and declassifies once it scrolls into view (or on hover/focus). */
export function Redact({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          t = setTimeout(() => setOpen(true), 700 + delay);
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [delay]);

  return (
    <span ref={ref} tabIndex={0} className={`redact ${open ? "is-open" : ""}`}>
      {children}
    </span>
  );
}
