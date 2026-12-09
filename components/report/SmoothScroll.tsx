"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { useEffect, useState } from "react";

/** Lenis smooth scrolling for mouse and trackpad users. Touch devices keep native momentum scrolling; reduced motion skips it. */
export function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(!mq.matches && fine.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;
  return <ReactLenis root options={{ lerp: 0.1, anchors: true, autoRaf: true }} />;
}
