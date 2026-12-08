"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE_NS from "three";

type Three = typeof THREE_NS;
type Kit = { THREE: Three; mat: THREE_NS.Material; dim: THREE_NS.Material; hole: THREE_NS.Material; RoundedBox: typeof import("three/examples/jsm/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry };

/* ── Object builders. Each returns a group in the XY plane facing +Z; sizing is normalised later. ── */

function padlock({ THREE, mat, hole, RoundedBox }: Kit) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBox(2.1, 1.7, 0.75, 6, 0.18), mat);
  body.position.y = -0.55;
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 32), hole);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, -0.42, 0.38);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.08), hole);
  slot.position.set(0, -0.64, 0.38);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.15, 20, 64, Math.PI), mat);
  arc.position.y = 0.72;
  const leg = new THREE.CylinderGeometry(0.15, 0.15, 0.75, 24);
  const l = new THREE.Mesh(leg, mat);
  l.position.set(-0.64, 0.36, 0);
  const r = new THREE.Mesh(leg, mat);
  r.position.set(0.64, 0.36, 0);
  g.add(body, ring, slot, arc, l, r);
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
  g.rotation.z = 0.35;
  return g;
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
  g.add(outer, inner, a, b);
  return g;
}

function server({ THREE, mat, dim, hole, RoundedBox }: Kit) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBox(1.8, 3.2, 1.3, 4, 0.08), dim));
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
  }
  return g;
}

function globe({ THREE, mat, hole }: Kit) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 64, 48), mat));
  // Graticule drawn as dark grooves so it reads as a globe in ASCII.
  for (let i = -2; i <= 2; i++) {
    const lat = (i * Math.PI) / 6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.16 * Math.cos(lat), 0.03, 6, 128), hole);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.16 * Math.sin(lat);
    g.add(ring);
  }
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.03, 6, 128), hole);
    m.rotation.y = (i * Math.PI) / 6;
    g.add(m);
  }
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
  const limb = (x: number, y: number, angle: number, len: number) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, len, 12), mat);
    m.position.set(x, y, 0);
    m.rotation.z = angle;
    g.add(m);
  };
  [0.35, -0.3, -0.95].forEach((y, i) => {
    const tilt = [0.9, 1.45, 2.1][i];
    limb(1.15, y, tilt, 1.0);
    limb(-1.15, y, -tilt, 1.0);
  });
  limb(0.4, 1.75, -0.45, 0.8);
  limb(-0.4, 1.75, 0.45, 0.8);
  return g;
}

const BUILDERS = { padlock, key, shield, server, globe, bug };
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

      // Normalise every object to the same visual footprint, centred on the origin.
      const wrap = new THREE.Group();
      wrap.add(built);
      const box = new THREE.Box3().setFromObject(built);
      built.position.sub(box.getCenter(new THREE.Vector3()));
      // Size by bounding sphere so nothing clips at any rotation.
      const radius = box.getBoundingSphere(new THREE.Sphere()).radius;
      wrap.scale.setScalar(2.2 / radius);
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
        host.releasePointerCapture(e.pointerId);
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
      className="relative flex aspect-square w-full cursor-grab touch-none select-none items-center justify-center overflow-hidden text-[0px] leading-none active:cursor-grabbing [&_table]:mx-auto"
    />
  );
}
