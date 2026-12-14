"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Rotate3d, RotateCcw, Pause, Play } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

type SceneKind = "dna-fluorophore" | "photonic-crystal" | "confocal-lens";

interface SceneCardMeta {
  kind: SceneKind;
  badge: string;
  title: string;
  subtitle: string;
  wavelength: string;
}

const SCENES: SceneCardMeta[] = [
  {
    kind: "dna-fluorophore",
    badge: "360° FRET / FISH",
    title: "Fluorescent DNA Double Helix",
    subtitle: "Excitation-tagged nucleotide base pairs with 488→520 nm FRET resonance.",
    wavelength: "488 / 520 nm",
  },
  {
    kind: "photonic-crystal",
    badge: "360° NANOPHOTONICS",
    title: "3D Photonic Crystal Lattice",
    subtitle: "Periodic dielectric nanosphere array guiding optical Bloch modes.",
    wavelength: "785 nm Bandgap",
  },
  {
    kind: "confocal-lens",
    badge: "360° MICROSCOPY",
    title: "Confocal Objective & Focal Cone",
    subtitle: "High-NA multi-ring lens focusing coherent photons onto a cellular spheroid.",
    wavelength: "1060 nm Multiphoton",
  },
];

interface Point3D {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  group?: number;
}

interface Edge3D {
  a: number;
  b: number;
  color: string;
}

function buildSceneGeometry(kind: SceneKind): { points: Point3D[]; edges: Edge3D[] } {
  const points: Point3D[] = [];
  const edges: Edge3D[] = [];

  if (kind === "dna-fluorophore") {
    const steps = 22;
    for (let i = 0; i < steps; i++) {
      const t = (i / (steps - 1)) * Math.PI * 3.2;
      const y = (i / (steps - 1) - 0.5) * 190;
      const r = 52;

      const idxA = points.length;
      points.push({
        x: Math.cos(t) * r,
        y,
        z: Math.sin(t) * r,
        color: i % 4 === 0 ? "#22d3ee" : "#f97316",
        size: i % 4 === 0 ? 4.5 : 3.2,
      });

      const idxB = points.length;
      points.push({
        x: Math.cos(t + Math.PI) * r,
        y,
        z: Math.sin(t + Math.PI) * r,
        color: i % 4 === 2 ? "#4ade80" : "#fbbf24",
        size: i % 4 === 2 ? 4.5 : 3.2,
      });

      // Base-pair rung
      edges.push({ a: idxA, b: idxB, color: "rgba(255,255,255,0.22)" });

      // Backbone links
      if (i > 0) {
        edges.push({ a: idxA - 2, b: idxA, color: "rgba(249,115,22,0.55)" });
        edges.push({ a: idxB - 2, b: idxB, color: "rgba(34,211,238,0.55)" });
      }
    }
  } else if (kind === "photonic-crystal") {
    const grid = 4;
    const spacing = 42;
    const offset = ((grid - 1) * spacing) / 2;

    const indexAt = (gx: number, gy: number, gz: number) => gx * grid * grid + gy * grid + gz;

    for (let gx = 0; gx < grid; gx++) {
      for (let gy = 0; gy < grid; gy++) {
        for (let gz = 0; gz < grid; gz++) {
          const isCenter = gx >= 1 && gx <= 2 && gy >= 1 && gy <= 2 && gz >= 1 && gz <= 2;
          points.push({
            x: gx * spacing - offset,
            y: gy * spacing - offset,
            z: gz * spacing - offset,
            color: isCenter ? "#22d3ee" : "#f97316",
            size: isCenter ? 4.2 : 3.0,
          });
        }
      }
    }

    for (let gx = 0; gx < grid; gx++) {
      for (let gy = 0; gy < grid; gy++) {
        for (let gz = 0; gz < grid; gz++) {
          const cur = indexAt(gx, gy, gz);
          if (gx + 1 < grid) edges.push({ a: cur, b: indexAt(gx + 1, gy, gz), color: "rgba(249,115,22,0.24)" });
          if (gy + 1 < grid) edges.push({ a: cur, b: indexAt(gx, gy + 1, gz), color: "rgba(34,211,238,0.24)" });
          if (gz + 1 < grid) edges.push({ a: cur, b: indexAt(gx, gy, gz + 1), color: "rgba(251,191,36,0.24)" });
        }
      }
    }
  } else {
    // confocal-lens: 3 optical lens rings + focal spheroid + laser cone rays
    const ringConfigs = [
      { y: -78, r: 72, color: "#38bdf8", count: 20 },
      { y: -52, r: 58, color: "#22d3ee", count: 18 },
      { y: -26, r: 40, color: "#fbbf24", count: 14 },
    ];

    const focalIdx = points.length;
    points.push({ x: 0, y: 66, z: 0, color: "#4ade80", size: 6.5 });

    // Cellular spheroid shell around focal point
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 26; i++) {
      const yy = 1 - (i / 25) * 2;
      const rad = Math.sqrt(1 - yy * yy);
      const th = golden * i;
      points.push({
        x: Math.cos(th) * rad * 32,
        y: 66 + yy * 32,
        z: Math.sin(th) * rad * 32,
        color: i % 2 === 0 ? "#4ade80" : "#f97316",
        size: 2.6,
      });
    }

    ringConfigs.forEach((ring) => {
      const start = points.length;
      for (let i = 0; i < ring.count; i++) {
        const a = (i / ring.count) * Math.PI * 2;
        const idx = points.length;
        points.push({
          x: Math.cos(a) * ring.r,
          y: ring.y,
          z: Math.sin(a) * ring.r,
          color: ring.color,
          size: 3.1,
        });
        if (i > 0) {
          edges.push({ a: idx - 1, b: idx, color: `${ring.color}66` });
        }
        if (i === ring.count - 1) {
          edges.push({ a: idx, b: start, color: `${ring.color}66` });
        }
        // Converging laser rays from outer ring to focal point
        if (ring.y === -78 && i % 2 === 0) {
          edges.push({ a: idx, b: focalIdx, color: "rgba(56, 189, 248, 0.28)" });
        }
      }
    });
  }

  return { points, edges };
}

function Interactive360Viewport({ meta }: { meta: SceneCardMeta }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isDarkRef = useRef(isDark);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  const resetRef = useRef(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let raf = 0;
    let rotY = 0.4;
    let rotX = 0.28;
    let velY = 0;
    let velX = 0;
    let zoom = 1;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    obs.observe(canvas);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.012;
      velX = dy * 0.012;
      rotY += velY;
      rotX += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoom = Math.min(1.6, Math.max(0.65, zoom - e.deltaY * 0.0008));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const { points, edges } = buildSceneGeometry(meta.kind);

    const draw = () => {
      if (visible) {
        if (resetRef.current) {
          rotY = 0.4;
          rotX = 0.28;
          velX = 0;
          velY = 0;
          zoom = 1;
          resetRef.current = false;
        }

        if (!dragging) {
          if (autoSpinRef.current) {
            rotY += 0.01;
          }
          rotY += velY;
          rotX += velX;
          velY *= 0.94;
          velX *= 0.94;
        }

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const projected = points.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const perspective = (320 / (320 + z2)) * zoom;
          return {
            sx: cx + x1 * perspective,
            sy: cy + y2 * perspective,
            z: z2,
            scale: perspective,
            color: p.color,
            size: p.size,
          };
        });

        const darkNow = isDarkRef.current;

        // Draw edges
        edges.forEach((edge) => {
          const pa = projected[edge.a];
          const pb = projected[edge.b];
          if (!pa || !pb) return;
          ctx.beginPath();
          ctx.moveTo(pa.sx, pa.sy);
          ctx.lineTo(pb.sx, pb.sy);
          ctx.strokeStyle =
            edge.color === "rgba(255,255,255,0.22)"
              ? darkNow
                ? "rgba(255,255,255,0.24)"
                : "rgba(124,45,18,0.28)"
              : edge.color;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        });

        // Depth-sort points back-to-front
        const sorted = [...projected].sort((a, b) => b.z - a.z);
        sorted.forEach((p) => {
          const r = Math.max(1.2, p.size * p.scale);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}30`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        });
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
    };
  }, [meta.kind]);

  return (
    <div className="rounded-3xl border border-orange-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div
        className={`relative h-56 sm:h-72 border-b border-orange-200 ${
          isDark ? "bg-[#0b0604]" : "bg-[#FFFBF5]"
        }`}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
        />

        <div
          className={`pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full backdrop-blur px-2.5 py-1 text-[10px] font-mono border ${
            isDark
              ? "bg-black/65 text-orange-300 border-white/10"
              : "bg-white/90 text-[#EA580C] border-orange-200"
          }`}
        >
          <Rotate3d className="h-3 w-3" />
          <span>DRAG 360° • SCROLL ZOOM</span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((v) => !v)}
            aria-label={autoSpin ? "Pause 360 rotation" : "Resume 360 rotation"}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
              isDark
                ? "bg-black/70 hover:bg-black/90 text-white border-white/15"
                : "bg-white/90 hover:bg-white text-[#431407] border-orange-200"
            }`}
          >
            {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoSpin ? "Pause" : "Spin"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetRef.current = true;
            }}
            aria-label="Reset 360 view"
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
              isDark
                ? "bg-black/70 hover:bg-black/90 text-white border-white/15"
                : "bg-white/90 hover:bg-white text-[#431407] border-orange-200"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold text-[#EA580C]">
              {meta.badge}
            </span>
            <span className="text-[11px] font-mono text-orange-900/60">
              {meta.wavelength}
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-bold text-[#431407]">{meta.title}</h3>
          <p className="mt-1 text-xs text-orange-950/75 leading-relaxed">
            {meta.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Biophotonics360Section() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EA580C]">
              <Rotate3d className="h-3.5 w-3.5" />
              <span>Interactive 360° 3D Biophotonics Models</span>
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#431407]">
              360° Optical &amp; <span className="text-orange-kinetic">Molecular Architectures</span>
            </h2>
            <p className="mt-1 text-sm text-orange-950/75 max-w-2xl">
              Drag any 3D specimen or optical assembly below to inspect it from full 360° angles,
              or scroll to zoom into its photon geometry.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SCENES.map((scene) => (
            <Interactive360Viewport key={scene.kind} meta={scene} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
