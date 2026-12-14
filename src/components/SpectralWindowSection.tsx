"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Radio, Rotate3d, RotateCcw, Waves } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

interface SpectralBand {
  id: string;
  nm: number;
  label: string;
  band: string;
  color: string;
  falseColorNote?: string;
  depthPercent: number;
  depthMm: string;
  absorber: string;
  summary: string;
}

const SPECTRAL_BANDS: SpectralBand[] = [
  {
    id: "uv",
    nm: 405,
    label: "405 nm",
    band: "Near-UV / Violet",
    color: "#8b5cf6",
    falseColorNote: "False-color near-UV boundary",
    depthPercent: 18,
    depthMm: "~0.15 mm (Epidermis)",
    absorber: "Melanin & NADH autofluorescence",
    summary:
      "Strong superficial absorption and autofluorescence excitation ideal for surface mucosal dysplasia and label-free metabolic imaging.",
  },
  {
    id: "vis",
    nm: 532,
    label: "532 nm",
    band: "Visible Green",
    color: "#22c55e",
    depthPercent: 34,
    depthMm: "~0.6 mm (Papillary Dermis)",
    absorber: "Oxy- & Deoxy-Hemoglobin",
    summary:
      "Peak hemoglobin absorption enables high-contrast superficial microvascular photoacoustic microscopy and retinal oximetry.",
  },
  {
    id: "nir1",
    nm: 800,
    label: "800 nm",
    band: "NIR-I Optical Window",
    color: "#f97316",
    falseColorNote: "False-color NIR-I visualization",
    depthPercent: 68,
    depthMm: "~3.5 mm (Subcutaneous)",
    absorber: "Minimal H₂O & Hb absorption",
    summary:
      "First biological transparency window where hemoglobin absorption drops sharply, enabling ICG fluorescence-guided surgery and deep brain fNIRS.",
  },
  {
    id: "nir2",
    nm: 1310,
    label: "1310 nm",
    band: "NIR-II Deep Window",
    color: "#ef4444",
    falseColorNote: "False-color SWIR/NIR-II visualization",
    depthPercent: 92,
    depthMm: "~6.0+ mm (Deep Tissue)",
    absorber: "Low Rayleigh scattering",
    summary:
      "Reduced photon scattering at longer wavelengths delivers millimeter-scale swept-source OCT and deep vascular tomography.",
  },
];

const TISSUE_LAYERS = [
  { name: "Epidermis", range: "0 – 0.15 mm", bg: "rgba(253, 186, 116, 0.22)" },
  { name: "Dermis & Capillary Bed", range: "0.15 – 1.5 mm", bg: "rgba(251, 146, 60, 0.22)" },
  { name: "Subcutaneous Tissue", range: "1.5 – 4.0 mm", bg: "rgba(234, 88, 12, 0.22)" },
  { name: "Deep Microvasculature", range: "4.0 – 6.5 mm", bg: "rgba(154, 52, 18, 0.28)" },
];

export function SpectralWindowSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isDarkRef = useRef(isDark);
  const [selectedIdx, setSelectedIdx] = useState(2);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  const resetRef = useRef(false);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ y: 0.62, x: 0.38, vy: 0, vx: 0, zoom: 1, dragging: false, lx: 0, ly: 0 });
  const band = SPECTRAL_BANDS[selectedIdx];

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let raf = 0;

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

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      rotRef.current.zoom = Math.min(1.65, Math.max(0.65, rotRef.current.zoom - e.deltaY * 0.0008));
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });

    let phase = 0;
    const draw = () => {
      if (visible) {
        phase += 0.055;

        const rState = rotRef.current;
        if (resetRef.current) {
          rState.y = 0.62;
          rState.x = 0.38;
          rState.vx = 0;
          rState.vy = 0;
          rState.zoom = 1;
          resetRef.current = false;
        }

        if (!rState.dragging) {
          if (autoSpinRef.current) {
            rState.y += 0.01;
          }
          rState.y += rState.vy;
          rState.x += rState.vx;
          rState.vy *= 0.93;
          rState.vx *= 0.93;
        }

        const rotY = rState.y;
        const rotX = rState.x;
        const zoom = rState.zoom;

        const w = canvas.width;
        const h = canvas.height;
        const darkNow = isDarkRef.current;
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const halfLen = Math.min(w * 0.42, 220);
        const amp = Math.min(h * 0.32, 48);
        const freq = (1400 / band.nm) * 0.028;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const project = (x: number, y: number, z: number) => {
          const x1 = x * cosY - z * sinY;
          const z1 = z * cosY + x * sinY;
          const y2 = y * cosX - z1 * sinX;
          const z2 = z1 * cosX + y * sinX;
          const scale = (440 / (440 + z2)) * zoom;
          return { sx: cx + x1 * scale, sy: cy + y2 * scale, z: z2, scale };
        };

        // 1. Propagation Axis (k)
        const axA = project(-halfLen, 0, 0);
        const axB = project(halfLen, 0, 0);
        ctx.beginPath();
        ctx.moveTo(axA.sx, axA.sy);
        ctx.lineTo(axB.sx, axB.sy);
        ctx.strokeStyle = darkNow ? "rgba(255,255,255,0.22)" : "rgba(67,20,7,0.25)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        const steps = 64;

        // 2. Orthogonal Magnetic Field (B-field on XZ plane)
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const frac = i / steps;
          const x = -halfLen + frac * halfLen * 2;
          const env = Math.sin(frac * Math.PI);
          const zVal = Math.sin((x + halfLen) * freq - phase) * amp * (0.45 + 0.55 * env);
          const p = project(x, 0, zVal);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);

          if (i % 4 === 0) {
            const p0 = project(x, 0, 0);
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p.sx, p.sy);
            ctx.moveTo(p.sx, p.sy);
          }
        }
        ctx.strokeStyle = darkNow ? "rgba(56, 189, 248, 0.65)" : "rgba(2, 132, 199, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // 3. Electric Field (E-field on XY plane)
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const frac = i / steps;
          const x = -halfLen + frac * halfLen * 2;
          const env = Math.sin(frac * Math.PI);
          const yVal = Math.sin((x + halfLen) * freq - phase) * amp * (0.45 + 0.55 * env);
          const p = project(x, yVal, 0);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = band.color;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Vertical E-field vectors
        ctx.beginPath();
        for (let i = 0; i <= steps; i += 4) {
          const frac = i / steps;
          const x = -halfLen + frac * halfLen * 2;
          const env = Math.sin(frac * Math.PI);
          const yVal = Math.sin((x + halfLen) * freq - phase) * amp * (0.45 + 0.55 * env);
          const p0 = project(x, 0, 0);
          const p1 = project(x, yVal, 0);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        ctx.strokeStyle = `${band.color}66`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // 4. Surfing Photon Nodes along E-field
        for (let i = 0; i < 6; i++) {
          const frac = ((phase * 0.08 + i / 6) % 1);
          const x = -halfLen + frac * halfLen * 2;
          const env = Math.sin(frac * Math.PI);
          const yVal = Math.sin((x + halfLen) * freq - phase) * amp * (0.45 + 0.55 * env);
          const p = project(x, yVal, 0);

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 6 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = `${band.color}33`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.8 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = band.color;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      ro.disconnect();
      canvas.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
    };
  }, [band]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-orange-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EA580C]">
              <Waves className="h-3.5 w-3.5" />
              <span>Optical Tissue Transparency Windows</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#431407]">
              Spectral Penetration &amp; <span className="text-orange-kinetic">360° 3D Wavefront</span>
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-orange-950/75">
              Drag the 3D electromagnetic wavefront 360° to inspect orthogonal Electric (E) &amp;
              Magnetic (B) field oscillations and compare tissue penetration depth.
            </p>
          </div>

          {band.falseColorNote && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-mono text-[#EA580C] self-start">
              <Radio className="h-3.5 w-3.5" />
              <span>{band.falseColorNote}</span>
            </div>
          )}
        </div>

        {/* Band Selector Pills */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SPECTRAL_BANDS.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-2xl p-3.5 text-left border transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#FFF7ED] border-[#EA580C] shadow-md -translate-y-0.5"
                    : "bg-[#FFFBF5] border-orange-200 hover:border-[#EA580C]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-extrabold" style={{ color: item.color }}>
                    {item.label}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
                <div className="mt-1 text-xs font-semibold text-[#431407]">
                  {item.band}
                </div>
              </button>
            );
          })}
        </div>

        {/* 360° 3D Wavefront Canvas + Tissue Depth Cross-Section */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className={`lg:col-span-7 rounded-2xl border border-orange-200 p-4 flex flex-col justify-between ${
              isDark ? "bg-[#120a06]" : "bg-[#FFFBF5]"
            }`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2 ${
                isDark ? "text-stone-300" : "text-orange-950/75"
              }`}
            >
              <span>3D E/B WAVEFRONT (λ = {band.nm} nm)</span>
              <span style={{ color: band.color }}>{band.band.toUpperCase()}</span>
            </div>

            <div
              className={`relative rounded-xl border overflow-hidden ${
                isDark ? "bg-black/40 border-white/10" : "bg-white border-orange-200"
              }`}
            >
              <canvas
                ref={waveCanvasRef}
                onPointerDown={(e) => {
                  rotRef.current.dragging = true;
                  rotRef.current.lx = e.clientX;
                  rotRef.current.ly = e.clientY;
                  rotRef.current.vx = 0;
                  rotRef.current.vy = 0;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!rotRef.current.dragging) return;
                  const dx = e.clientX - rotRef.current.lx;
                  const dy = e.clientY - rotRef.current.ly;
                  rotRef.current.lx = e.clientX;
                  rotRef.current.ly = e.clientY;
                  rotRef.current.vy = dx * 0.012;
                  rotRef.current.vx = dy * 0.012;
                  rotRef.current.y += rotRef.current.vy;
                  rotRef.current.x += rotRef.current.vx;
                }}
                onPointerUp={(e) => {
                  rotRef.current.dragging = false;
                  try {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  } catch {
                    // ignore
                  }
                }}
                onPointerCancel={() => {
                  rotRef.current.dragging = false;
                }}
                className="w-full h-48 sm:h-52 block cursor-grab active:cursor-grabbing touch-none"
              />
              <div
                className={`pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full backdrop-blur px-2.5 py-0.5 text-[10px] font-mono border ${
                  isDark
                    ? "bg-black/65 text-orange-300 border-white/10"
                    : "bg-white/90 text-[#EA580C] border-orange-200"
                }`}
              >
                <Rotate3d className="h-3 w-3" />
                <span>DRAG 360° • ZOOM</span>
              </div>

              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoSpin((v) => !v)}
                  aria-label={autoSpin ? "Pause 360 rotation" : "Auto-spin 360"}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-medium transition cursor-pointer ${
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
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-medium transition cursor-pointer ${
                    isDark
                      ? "bg-black/70 hover:bg-black/90 text-white border-white/15"
                      : "bg-white/90 hover:bg-white text-[#431407] border-orange-200"
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div
              className={`mt-3 flex flex-wrap items-center justify-between gap-2 text-xs ${
                isDark ? "text-stone-300" : "text-orange-950/75"
              }`}
            >
              <span>
                Primary Absorber:{" "}
                <strong className={isDark ? "text-white" : "text-[#431407]"}>{band.absorber}</strong>
              </span>
              <span className={`font-mono ${isDark ? "text-orange-300" : "text-[#EA580C]"}`}>
                Depth: {band.depthMm}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-orange-200 bg-[#FFFBF5] p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C]">
                Tissue Penetration Profile
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-orange-950/75 leading-relaxed">
                {band.summary}
              </p>
            </div>

            <div className="relative rounded-xl border border-orange-200 overflow-hidden">
              {TISSUE_LAYERS.map((layer) => (
                <div
                  key={layer.name}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs border-b last:border-b-0 border-orange-200"
                  style={{ backgroundColor: layer.bg }}
                >
                  <span className="font-semibold text-[#431407]">{layer.name}</span>
                  <span className="font-mono text-[11px] text-orange-950/75">
                    {layer.range}
                  </span>
                </div>
              ))}

              {/* Animated Photon Penetration Beam Overlay */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ height: `${band.depthPercent}%` }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-12 rounded-b-full opacity-75 blur-[1px]"
                style={{
                  background: `linear-gradient(to bottom, ${band.color}, ${band.color}22)`,
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
