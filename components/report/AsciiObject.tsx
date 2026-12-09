"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE_NS from "three";

type Three = typeof THREE_NS;
type Kit = { THREE: Three; mat: THREE_NS.Material; dim: THREE_NS.Material; hole: THREE_NS.Material; RoundedBox: typeof import("three/examples/jsm/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry };

/* ── Object builders. Each returns a group in the XY plane facing +Z; sizing is normalised later.
   A builder may set `userData.animate(t)` (t in seconds) for its own idle motion. ── */

type Animate = (t: number) => void;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** 0→1→0 over one period, holding at each end: a smooth "open, hold, close, hold" cycle. */
const cycle = (t: number, period: number) => {
  const p = (t % period) / period;
  if (p < 0.15) return ease(p / 0.15);
  if (p < 0.5) return 1;
  if (p < 0.65) return 1 - ease((p - 0.5) / 0.15);
  return 0;
};

function padlock({ THREE, mat, hole, RoundedBox }: Kit) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBox(2.1, 1.7, 0.75, 6, 0.18), mat);
  body.position.y = -0.55;
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 32), hole);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, -0.42, 0.38);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.08), hole);
  slot.position.set(0, -0.64, 0.38);
  // The shackle pivots on its right leg.
  const shackle = new THREE.Group();
  shackle.position.x = 0.64;
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.15, 20, 64, Math.PI), mat);
  arc.position.set(-0.64, 0.72, 0);
  const leg = new THREE.CylinderGeometry(0.15, 0.15, 0.75, 24);
  const l = new THREE.Mesh(leg, mat);
  l.position.set(-1.28, 0.36, 0);
  const r = new THREE.Mesh(leg, mat);
  r.position.set(0, 0.36, 0);
  shackle.add(arc, l, r);
  g.add(body, ring, slot, shackle);
  g.userData.animate = ((t) => {
    // Locked for a beat, then pop the shackle and swing it open a little.
    const k = cycle(Math.max(0, t - 1.2), 6);
    shackle.position.y = Math.min(1, k * 2) * 0.34;
    shackle.rotation.y = Math.max(0, k * 2 - 1) * -0.75;
  }) satisfies Animate;
  return g;
}

function key({ THREE, mat, hole }: Kit) {
  const g = new THREE.Group();
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.22, 24, 64), mat);
  bow.position.x = -1.5;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 32), mat);
  collar.rotation.z = Math.PI / 2;
  collar.position.x = -0.75;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.3, 24), mat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.45;
  g.add(bow, collar, shaft);
  [
    [0.85, 0.5],
    [1.15, 0.32],
    [1.42, 0.46],
  ].forEach(([x, h]) => {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.2, h, 0.24), mat);
    tooth.position.set(x, -h / 2 - 0.05, 0);
    g.add(tooth);
  });
  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.3), hole);
  notch.position.set(0.4, 0, 0.02);
  g.add(notch);
  const turn = new THREE.Group();
  turn.add(g);
  turn.rotation.z = 0.35;
  turn.userData.animate = ((t) => {
    g.rotation.x = cycle(Math.max(0, t - 1), 5) * (Math.PI / 3);
  }) satisfies Animate;
  return turn;
}

function shield({ THREE, mat, dim }: Kit) {
  const outline = (k: number) => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.45 * k);
    s.quadraticCurveTo(0.7 * k, 1.1 * k, 1.25 * k, 1.2 * k);
    s.lineTo(1.2 * k, 0.15 * k);
    s.quadraticCurveTo(1.1 * k, -0.95 * k, 0, -1.55 * k);
    s.quadraticCurveTo(-1.1 * k, -0.95 * k, -1.2 * k, 0.15 * k);
    s.lineTo(-1.25 * k, 1.2 * k);
    s.quadraticCurveTo(-0.7 * k, 1.1 * k, 0, 1.45 * k);
    return s;
  };
  const opts = { depth: 0.3, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 32 };
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.ExtrudeGeometry(outline(1), opts), mat);
  const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(outline(0.72), { ...opts, depth: 0.12 }), dim);
  inner.position.z = 0.38;
  // A check mark: two bars.
  const a = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.6, 0.2), mat);
  a.position.set(-0.25, -0.05, 0.62);
  a.rotation.z = 0.75;
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.1, 0.2), mat);
  b.position.set(0.2, 0.12, 0.62);
  b.rotation.z = -0.6;
  const check = new THREE.Group();
  check.add(a, b);
  g.add(outer, inner, check);
  g.userData.animate = ((t) => {
    const p = (t % 4) / 4;
    const stamp = p < 0.12 ? 1 + 0.35 * Math.sin((p / 0.12) * Math.PI) : 1;
    check.scale.setScalar(stamp);
    check.position.z = (stamp - 1) * 0.6;
    inner.position.z = 0.38 + Math.sin(t * 2) * 0.04;
  }) satisfies Animate;
  return g;
}

function server({ THREE, mat, dim, hole, RoundedBox }: Kit) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBox(1.8, 3.2, 1.3, 4, 0.08), dim));
  const leds: THREE_NS.Mesh[] = [];
  const units: THREE_NS.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const y = 1.25 - i * 0.5;
    const unit = new THREE.Mesh(new RoundedBox(1.6, 0.38, 0.14, 3, 0.04), mat);
    unit.position.set(0, y, 0.68);
    g.add(unit);
    for (let v = 0; v < 4; v++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.05), hole);
      vent.position.set(-0.6 + v * 0.13, y, 0.76);
      g.add(vent);
    }
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.05), i % 2 ? hole : mat);
    led.position.set(0.55, y, 0.78);
    g.add(led);
    leds.push(led);
    units.push(unit);
  }
  g.userData.animate = ((t) => {
    leds.forEach((led, i) => {
      // Pseudo-random activity per LED, stable per time step.
      const on = Math.sin(Math.floor(t * 8) * (i + 1) * 12.9898) > 0.1;
      led.material = on ? mat : hole;
    });
    units[2].position.z = 0.68 + cycle(t, 7) * 0.45;
  }) satisfies Animate;
  return g;
}

function globe({ THREE, mat, hole }: Kit) {
  const g = new THREE.Group();
  const earth = new THREE.Group();
  g.add(earth);
  earth.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 64, 48), mat));
  // Graticule drawn as dark grooves so it reads as a globe in ASCII.
  for (let i = -2; i <= 2; i++) {
    const lat = (i * Math.PI) / 6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.16 * Math.cos(lat), 0.03, 6, 128), hole);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.16 * Math.sin(lat);
    earth.add(ring);
  }
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.03, 6, 128), hole);
    m.rotation.y = (i * Math.PI) / 6;
    earth.add(m);
  }
  // A packet hopping around the equator.
  const packet = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), mat);
  g.add(packet);
  g.rotation.z = 0.32;
  g.userData.animate = ((t) => {
    earth.rotation.y = t * 0.6;
    const a = t * 1.6;
    packet.position.set(Math.cos(a) * 1.4, Math.sin(a * 2) * 0.15, Math.sin(a) * 1.4);
    packet.rotation.set(a, a * 1.3, 0);
  }) satisfies Animate;
  return g;
}

function bug({ THREE, mat, hole }: Kit) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 40, 28), mat);
  body.scale.set(1, 1.35, 0.6);
  body.position.y = -0.3;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 32, 20), mat);
  head.scale.set(1.1, 0.85, 0.6);
  head.position.y = 1.05;
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.1, 0.1), hole);
  seam.position.set(0, -0.35, 0.55);
  g.add(body, head, seam);
  const limbs: { m: THREE_NS.Mesh; base: number; phase: number }[] = [];
  const limb = (x: number, y: number, angle: number, len: number) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, len, 12), mat);
    m.position.set(x, y, 0);
    m.rotation.z = angle;
    g.add(m);
    limbs.push({ m, base: angle, phase: limbs.length });
  };
  [0.35, -0.3, -0.95].forEach((y, i) => {
    const tilt = [0.9, 1.45, 2.1][i];
    limb(1.15, y, tilt, 1.0);
    limb(-1.15, y, -tilt, 1.0);
  });
  limb(0.4, 1.75, -0.45, 0.8);
  limb(-0.4, 1.75, 0.45, 0.8);
  g.userData.animate = ((t) => {
    limbs.forEach(({ m, base, phase }, i) => {
      const antenna = i >= 6;
      const amp = antenna ? 0.12 : 0.22;
      const speed = antenna ? 3 : 9;
      m.rotation.z = base + Math.sin(t * speed + phase * (antenna ? 1.7 : Math.PI / 2)) * amp;
    });
  }) satisfies Animate;
  return g;
}

function terminal({ THREE, mat, dim, hole, RoundedBox }: Kit) {
  const g = new THREE.Group();
  const bezel = new THREE.Mesh(new RoundedBox(3, 2.1, 0.3, 4, 0.1), mat);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.7, 0.05), hole);
  screen.position.z = 0.16;
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 0.25), dim);
  stand.position.y = -1.3;
  const foot = new THREE.Mesh(new RoundedBox(1.4, 0.12, 0.7, 3, 0.04), mat);
  foot.position.y = -1.58;
  g.add(bezel, screen, stand, foot);
  // Lines of output: bright bars on the dark screen.
  const lines: THREE_NS.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.04), mat);
    g.add(line);
    lines.push(line);
  }
  const cursor = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.04), mat);
  g.add(cursor);
  const widths = [0.6, 1.9, 1.2, 2.1, 0.9, 1.5, 0.7, 1.8];
  g.userData.animate = ((t) => {
    const step = Math.floor(t * 1.5);
    const typed = (t * 1.5) % 1;
    lines.forEach((line, i) => {
      const w = i === lines.length - 1 ? widths[(step + i) % widths.length] * typed : widths[(step + i) % widths.length];
      line.scale.x = Math.max(0.001, w);
      line.position.set(-1.15 + w / 2, 0.62 - i * 0.28, 0.2);
    });
    const last = lines[lines.length - 1];
    cursor.position.set(-1.15 + last.scale.x + 0.12, last.position.y, 0.2);
    cursor.visible = Math.floor(t * 3) % 2 === 0;
  }) satisfies Animate;
  return g;
}

const BUILDERS = { padlock, key, shield, server, globe, bug, terminal };
type ObjectName = keyof typeof BUILDERS;

/** Fig. 1: a random security-themed object, rendered live as ASCII with three.js. Drag to rotate. */
export function AsciiObject() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState<ObjectName | null>(null);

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

      const names = Object.keys(BUILDERS) as ObjectName[];
      const picked = names[Math.floor(Math.random() * names.length)];
      setName(picked);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.3, 7.4);
      scene.add(new THREE.AmbientLight(0xffffff, 0.08));
      const keyLight = new THREE.PointLight(0xffffff, 140, 0, 2);
      keyLight.position.set(4, 5, 6);
      const rim = new THREE.PointLight(0xffffff, 40, 0, 2);
      rim.position.set(-6, -2, 3);
      scene.add(keyLight, rim);

      const mat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 40 });
      const dim = new THREE.MeshPhongMaterial({ color: 0x8a8a8a, shininess: 10 });
      const hole = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const built = BUILDERS[picked]({ THREE, mat, dim, hole, RoundedBox: RoundedBoxGeometry });
      const animate = built.userData.animate as Animate | undefined;
      animate?.(0);

      // Normalise every object to the same visual footprint, centred on the origin.
      const wrap = new THREE.Group();
      wrap.add(built);
      const box = new THREE.Box3().setFromObject(built);
      built.position.sub(box.getCenter(new THREE.Vector3()));
      // Size by bounding sphere so nothing clips at any rotation.
      const radius = box.getBoundingSphere(new THREE.Sphere()).radius;
      const fit = 2.2 / radius;
      wrap.scale.setScalar(reduced ? fit : 0.001);
      scene.add(wrap);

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

      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let base = -0.35;
      let tiltX = 0.15;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        host.setPointerCapture(e.pointerId);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        base += (e.clientX - lastX) * 0.01;
        tiltX = Math.max(-0.6, Math.min(0.8, tiltX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
      };
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerup", onUp);
      // Touch: a vertical swipe scrolls the page and cancels the drag.
      host.addEventListener("pointercancel", onUp);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);

      // The ASCII pass rewrites a DOM table every frame; cap it at ~30 fps on touch devices to spare the battery.
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const frameGap = coarse ? 1000 / 30 : 0;
      let last = 0;
      let raf = 0;
      let t = 0;
      let clock = 0; // seconds of visible, unpaused time
      let prev = 0;
      // Every few seconds the frame glitches: a quick horizontal tear.
      let nextGlitch = 3 + Math.random() * 4;
      const tick = (now = 0) => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        if (now - last < frameGap) return;
        const dt = prev ? Math.min(0.1, (now - prev) / 1000) : 0;
        prev = now;
        last = now;
        if (!reduced) {
          clock += dt;
          animate?.(clock);
          // Build-in: grow from nothing with a small overshoot.
          const k = Math.min(1, clock / 0.9);
          const back = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
          wrap.scale.setScalar(fit * Math.max(0.001, back));
          if (clock > nextGlitch) {
            const g = clock - nextGlitch;
            if (g < 0.18) el.style.transform = `translateX(${(Math.random() - 0.5) * 14}px) skewX(${(Math.random() - 0.5) * 8}deg)`;
            else {
              el.style.transform = "";
              nextGlitch = clock + 4 + Math.random() * 5;
            }
          }
        }
        t += reduced || dragging ? 0 : coarse ? 0.024 : 0.012;
        const sway = base + Math.sin(t) * 0.6;
        wrap.rotation.y += (sway - wrap.rotation.y) * (dragging ? 0.5 : 0.06);
        wrap.rotation.x += (tiltX - wrap.rotation.x) * 0.08;
        effect.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerup", onUp);
        host.removeEventListener("pointercancel", onUp);
        el.remove();
        renderer.dispose();
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) o.geometry.dispose();
        });
        mat.dispose();
        dim.dispose();
        hole.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={name ? `ASCII rendering of a ${name}` : "ASCII rendering"}
      className="relative flex aspect-square w-full cursor-grab touch-pan-y select-none items-center justify-center overflow-hidden text-[0px] leading-none active:cursor-grabbing [&_table]:mx-auto"
    />
  );
}
