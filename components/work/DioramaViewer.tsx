"use client";

import { useEffect, useRef, useState } from "react";
import type { DioramaStage, CameraPreset } from "@/lib/stage/dioramaStage";

const PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "server", label: "Rack" },
  { id: "workstation", label: "Desk" },
  { id: "arcade", label: "Arcade" },
  { id: "telemetry", label: "Dish" },
];

/** Strips the old "Title // detail" convention down to the title. */
const shortLabel = (label: string) => label.split("//")[0].trim();

export function DioramaViewer({ poster }: { poster?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<DioramaStage | null>(null);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [preset, setPreset] = useState<CameraPreset>("overview");

  useEffect(() => {
    if (!started || !canvasRef.current) return;
    let alive = true;
    (async () => {
      try {
        // Three.js only loads once the visitor asks for the live scene.
        const { DioramaStage } = await import("@/lib/stage/dioramaStage");
        const stage = await DioramaStage.create(canvasRef.current!, {
          onProgress: (p) => alive && setProgress(Math.round(p * 100)),
          onHoverHit: (hit) => alive && setLabel(hit ? shortLabel(hit.label) : null),
        });
        if (!alive) return stage.dispose();
        stageRef.current = stage;
        setReady(true);
      } catch (err) {
        console.error(err);
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, [started]);

  const choose = (p: CameraPreset) => {
    setPreset(p);
    stageRef.current?.setPreset(p);
  };

  return (
    <div className="absolute inset-0 bg-[#0c1017]">
      {!started && (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="group absolute inset-0 z-10 block"
          aria-label="Load the interactive 3D scene"
        >
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={poster} alt="" className="h-full w-full object-cover opacity-90" />
          )}
          <span className="absolute bottom-6 left-6 bg-white px-4 py-2 text-sm font-medium text-[#111] transition-colors group-hover:bg-[#ff5a1f] group-hover:text-white">
            Load interactive scene
          </span>
        </button>
      )}

      {started && !ready && !failed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-sm text-white/70">
          Loading scene… {progress}%
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-sm text-white/70">
          The 3D scene could not start on this device.
        </div>
      )}

      <canvas ref={canvasRef} className="block h-full w-full cursor-grab active:cursor-grabbing" />

      {ready && (
        <>
          <div className="absolute left-4 top-4 flex flex-wrap gap-1">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => choose(p.id)}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  preset === p.id ? "bg-white text-[#111]" : "bg-black/50 text-white/80 hover:bg-black/70"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="pointer-events-none absolute bottom-4 left-4 text-xs text-white/70">
            {label ?? "Drag to orbit · scroll to zoom · hover a prop"}
          </p>
        </>
      )}
    </div>
  );
}
