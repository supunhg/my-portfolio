"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fig. 1: a padlock built from primitives, rendered through three.js' AsciiEffect
 * so it reads like an exhibit printed in the report. Drag to rotate, click to open the shackle.
 */
export function AsciiLock() {
  const hostRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { AsciiEffect } = await import("three/examples/jsm/effects/AsciiEffect.js");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.35, 7.1);

      scene.add(new THREE.AmbientLight(0xffffff, 0.08));
      const key = new THREE.PointLight(0xffffff, 140, 0, 2);
      key.position.set(4, 5, 6);
      scene.add(key);
      const rim = new THREE.PointLight(0xffffff, 40, 0, 2);
      rim.position.set(-6, -2, 3);
      scene.add(rim);

      const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 40, flatShading: false });
      const hole = new THREE.MeshBasicMaterial({ color: 0x000000 });

      const lock = new THREE.Group();
      const body = new THREE.Mesh(new RoundedBoxGeometry(2.1, 1.7, 0.75, 6, 0.18), mat);
      body.position.y = -0.55;
      lock.add(body);

      const keyhole = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 32), hole);
      ring.rotation.x = Math.PI / 2;
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.08), hole);
      slot.position.y = -0.22;
      keyhole.add(ring, slot);
      keyhole.position.set(0, -0.42, 0.38);
      lock.add(keyhole);

      // Shackle pivots around its left leg, so opening swings it out like a real lock.
      const R = 0.64;
      const shackle = new THREE.Group();
      const arc = new THREE.Mesh(new THREE.TorusGeometry(R, 0.15, 20, 64, Math.PI), mat);
      arc.position.y = 0.72;
      const legGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.75, 24);
      const legL = new THREE.Mesh(legGeo, mat);
      legL.position.set(-R, 0.36, 0);
      const legR = new THREE.Mesh(legGeo, mat);
      legR.position.set(R, 0.36, 0);
      shackle.add(arc, legL, legR);
      shackle.position.x = R;
      const pivot = new THREE.Group();
      pivot.position.x = -R;
      pivot.add(shackle);
      lock.add(pivot);
      scene.add(lock);

      const renderer = new THREE.WebGLRenderer({ antialias: false });
      const effect = new AsciiEffect(renderer, " .:-=+*#%@", { invert: true, resolution: 0.2 });
      const el = effect.domElement as HTMLElement;
      el.style.color = "var(--ink)";
      el.style.backgroundColor = "transparent";
      el.style.cursor = "inherit";
      el.setAttribute("aria-hidden", "true");
      host.appendChild(el);

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        effect.setSize(w, h);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // Interaction: drag rotates; otherwise a slow idle turn.
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let moved = 0;
      let base = -0.35;
      let tiltX = 0.18;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        moved = 0;
        lastX = e.clientX;
        lastY = e.clientY;
        host.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        moved += Math.abs(dx) + Math.abs(dy);
        base += dx * 0.01;
        tiltX = Math.max(-0.6, Math.min(0.8, tiltX + dy * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        host.releasePointerCapture(e.pointerId);
        if (moved < 6) {
          openRef.current = !openRef.current;
          setOpen(openRef.current);
        }
      };
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerup", onUp);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);

      let raf = 0;
      let t = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        t += reduced || dragging ? 0 : 0.012;
        const sway = base + Math.sin(t) * 0.6;
        lock.rotation.y += (sway - lock.rotation.y) * (dragging ? 0.5 : 0.06);
        lock.rotation.x += (tiltX - lock.rotation.x) * 0.08;
        const target = openRef.current ? 1 : 0;
        pivot.position.y += (target * 0.55 - pivot.position.y) * 0.1;
        pivot.rotation.y += (target * -2.1 - pivot.rotation.y) * 0.08;
        effect.render(scene, camera);
      };
      tick();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerup", onUp);
        el.remove();
        renderer.dispose();
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) o.geometry.dispose();
        });
        mat.dispose();
        hole.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <figure className="flex h-full flex-col">
      <div
        ref={hostRef}
        role="img"
        aria-label="ASCII rendering of a rotating padlock"
        className="relative aspect-square w-full cursor-grab touch-none select-none overflow-hidden font-mono text-[0px] leading-none active:cursor-grabbing [&_table]:mx-auto"
      >
        {!ready && <div className="absolute inset-0 grid place-items-center font-mono text-xs text-ink-3">rendering fig. 1…</div>}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-rule pt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-3">
        <span>Fig. 1 — Padlock, rendered live as ASCII with three.js</span>
        <span className={open ? "text-signal" : "text-ink-2"}>State: {open ? "Open" : "Locked"}</span>
      </figcaption>
    </figure>
  );
}
