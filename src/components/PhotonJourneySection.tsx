"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Eye, Layers, Pause, Play, Rotate3d, RotateCcw, Sparkles, Zap } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

type ModalityId = "confocal" | "raman" | "oct" | "pdt";

interface ModalityConfig {
  id: ModalityId;
  badge: string;
  title: string;
  subtitle: string;
  wavelength: string;
  penetration: string;
  resolution: string;
  application: string;
  beamColor: string;
  emissionColor: string;
  description: string;
}

const MODALITIES: ModalityConfig[] = [
  {
    id: "confocal",
    badge: "488 nm → 520 nm",
    title: "Fluorescence Confocal",
    subtitle: "Excitation & Stokes-Shifted Emission",
    wavelength: "488 nm Laser",
    penetration: "150 – 250 µm",
    resolution: "220 nm Lateral",
    application: "Live-cell organelle & tumor margin imaging",
    beamColor: "#22d3ee",
    emissionColor: "#4ade80",
    description:
      "Coherent 488 nm photons converge through a high-NA objective lens onto fluorophore-tagged cellular membranes, triggering Stokes-shifted 520 nm green fluorescence.",
  },
  {
    id: "raman",
    badge: "785 nm NIR",
    title: "Raman Spectroscopy",
    subtitle: "Label-Free Vibrational Fingerprinting",
    wavelength: "785 nm (False-color)",
    penetration: "1.5 – 3.0 mm",
    resolution: "1.2 µm Confocal",
    application: "Intraoperative breast & brain margin detection",
    beamColor: "#f97316",
    emissionColor: "#a855f7",
    description:
      "Near-infrared photons undergo inelastic scattering off molecular bonds (amide, lipid, DNA), revealing biochemical signatures without exogenous dyes.",
  },
  {
    id: "oct",
    badge: "1060 nm Swept",
    title: "Optical Coherence Tomography",
    subtitle: "Depth-Resolved Interferometry",
    wavelength: "1060 nm (False-color)",
    penetration: "2.0 – 3.5 mm",
    resolution: "4.5 µm Axial",
    application: "Retinal angiography & coronary plaque mapping",
    beamColor: "#fbbf24",
    emissionColor: "#38bdf8",
    description:
      "Low-coherence interferometry splits light between a reference mirror and layered tissue, reconstructing cross-sectional micro-architecture from backscattered echoes.",
  },
  {
    id: "pdt",
    badge: "660 nm Therapeutic",
    title: "Photodynamic Therapy",
    subtitle: "Targeted Singlet Oxygen Activation",
    wavelength: "660 nm Deep Red",
    penetration: "4.0 – 6.0 mm",
    resolution: "Targeted Spheroid",
    application: "Localized oncology & antimicrobial ablation",
    beamColor: "#f43f5e",
    emissionColor: "#fb923c",
    description:
      "Deep-red photons activate tumor-localized photosensitizers, transferring energy to triplet oxygen to generate cytotoxic singlet oxygen (¹O₂) with spatial precision.",
  },
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function PhotonJourneySection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isDarkRef = useRef(isDark);
  const [activeId, setActiveId] = useState<ModalityId>("confocal");
  const [scattering, setScattering] = useState(35);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  const resetRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ y: 0.55, x: 0.32, vy: 0, vx: 0, zoom: 1, dragging: false, lx: 0, ly: 0 });

  const active = MODALITIES.find((m) => m.id === activeId) ?? MODALITIES[0];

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

    const photons = Array.from({ length: 44 }, (_, i) => ({
      t: i / 44,
      speed: 0.0042 + (i % 5) * 0.0007,
      angle: (i * 2.39996) % (Math.PI * 2),
      radialFrac: 0.25 + ((i % 6) / 6) * 0.72,
      scatterAngle: (Math.sin(i * 1.9) * Math.PI) / 2,
    }));

    let tick = 0;

    const draw = () => {
      if (visible) {
        tick += 0.025;

        const rState = rotRef.current;
        if (resetRef.current) {
          rState.y = 0.55;
          rState.x = 0.32;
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

        // Subtle optical table grid
        ctx.strokeStyle = darkNow ? "rgba(255, 255, 255, 0.04)" : "rgba(124, 45, 18, 0.06)";
        ctx.lineWidth = 1;
        const gridStep = Math.max(28, w / 18);
        for (let gx = 0; gx < w; gx += gridStep) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += gridStep) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        const cx = w * 0.5;
        const cy = h * 0.48;
        const span = Math.min(w * 0.36, 220);
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const project = (p: Vec3) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const scale = (460 / (460 + z2)) * zoom;
          return { sx: cx + x1 * scale, sy: cy + y2 * scale, z: z2, scale };
        };

        const srcX = -span;
        const lensX = -span * 0.32;
        const cellX = span * 0.42;
        const detX = span;

        // 1. 3D Laser Source Box
        const drawBox3D = (x0: number, x1: number, hw: number, hh: number, stroke: string, fill: string) => {
          const corners = [
            project({ x: x0, y: -hh, z: -hw }),
            project({ x: x1, y: -hh, z: -hw }),
            project({ x: x1, y: hh, z: -hw }),
            project({ x: x0, y: hh, z: -hw }),
            project({ x: x0, y: -hh, z: hw }),
            project({ x: x1, y: -hh, z: hw }),
            project({ x: x1, y: hh, z: hw }),
            project({ x: x0, y: hh, z: hw }),
          ];
          const pairs = [
            [0, 1], [1, 2], [2, 3], [3, 0],
            [4, 5], [5, 6], [6, 7], [7, 4],
            [0, 4], [1, 5], [2, 6], [3, 7],
          ];
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.moveTo(corners[0].sx, corners[0].sy);
          ctx.lineTo(corners[1].sx, corners[1].sy);
          ctx.lineTo(corners[2].sx, corners[2].sy);
          ctx.lineTo(corners[3].sx, corners[3].sy);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.5;
          pairs.forEach(([a, b]) => {
            ctx.beginPath();
            ctx.moveTo(corners[a].sx, corners[a].sy);
            ctx.lineTo(corners[b].sx, corners[b].sy);
            ctx.stroke();
          });
        };

        drawBox3D(
          srcX - 24,
          srcX + 14,
          20,
          22,
          active.beamColor,
          darkNow ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.65)"
        );

        // 2. 3D Objective Lens Rings (YZ plane)
        const lensR = Math.min(h * 0.25, 64);
        const lensPts: { sx: number; sy: number }[] = [];
        for (let i = 0; i <= 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          lensPts.push(project({ x: lensX, y: Math.sin(a) * lensR, z: Math.cos(a) * lensR * 0.65 }));
        }
        ctx.beginPath();
        lensPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.sx, pt.sy) : ctx.lineTo(pt.sx, pt.sy)));
        ctx.closePath();
        ctx.fillStyle = darkNow ? "rgba(186, 230, 253, 0.14)" : "rgba(2, 132, 199, 0.10)";
        ctx.fill();
        ctx.strokeStyle = darkNow ? "rgba(186, 230, 253, 0.65)" : "rgba(2, 132, 199, 0.55)";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // 3. 3D Volumetric Beam Rays (Source -> Lens -> Cell)
        const srcExit = project({ x: srcX + 14, y: 0, z: 0 });
        const cellCenter = project({ x: cellX, y: 0, z: 0 });
        [0, 6, 12, 18].forEach((idx) => {
          const rim = lensPts[idx];
          ctx.beginPath();
          ctx.moveTo(srcExit.sx, srcExit.sy);
          ctx.lineTo(rim.sx, rim.sy);
          ctx.lineTo(cellCenter.sx, cellCenter.sy);
          ctx.strokeStyle = `${active.beamColor}44`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });

        // 4. 3D Biological Cell (dual orthogonal wobble rings + nucleus)
        const cellR = Math.min(h * 0.16, 40);
        const glow = ctx.createRadialGradient(
          cellCenter.sx,
          cellCenter.sy,
          3,
          cellCenter.sx,
          cellCenter.sy,
          cellR * 2.1 * cellCenter.scale
        );
        glow.addColorStop(0, `${active.emissionColor}55`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cellCenter.sx, cellCenter.sy, cellR * 2.1 * cellCenter.scale, 0, Math.PI * 2);
        ctx.fill();

        [0, Math.PI / 2].forEach((tilt) => {
          ctx.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.15; a += 0.2) {
            const wobble = cellR * (1 + 0.06 * Math.sin(a * 4 + tick));
            const pt = project({
              x: cellX + Math.cos(a) * wobble * (tilt === 0 ? 1 : 0.35),
              y: Math.sin(a) * wobble,
              z: Math.cos(a) * wobble * (tilt === 0 ? 0.35 : 1),
            });
            if (a === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.closePath();
          ctx.strokeStyle = active.emissionColor;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });

        // Nucleus core
        ctx.beginPath();
        ctx.arc(cellCenter.sx, cellCenter.sy, cellR * 0.36 * cellCenter.scale, 0, Math.PI * 2);
        ctx.fillStyle = `${active.emissionColor}55`;
        ctx.fill();
        ctx.strokeStyle = active.emissionColor;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // 5. 3D Detector Plate
        drawBox3D(
          detX - 6,
          detX + 8,
          28,
          Math.min(h * 0.2, 48),
          active.emissionColor,
          darkNow ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.65)"
        );

        // 6. 3D Propagating Photons (depth-sorted)
        const scatterFactor = scattering / 100;
        const projectedPhotons = photons.map((p) => {
          p.t += p.speed;
          if (p.t > 1) p.t = 0;

          let pos: Vec3;
          let color = active.beamColor;
          let radius = 2.6;

          if (p.t < 0.34) {
            const k = p.t / 0.34;
            const r = lensR * 0.78 * p.radialFrac * (0.15 + 0.85 * k);
            pos = {
              x: srcX + 14 + (lensX - (srcX + 14)) * k,
              y: Math.sin(p.angle) * r,
              z: Math.cos(p.angle) * r * 0.65,
            };
          } else if (p.t < 0.68) {
            const k = (p.t - 0.34) / 0.34;
            const r = lensR * 0.78 * p.radialFrac * (1 - k);
            pos = {
              x: lensX + (cellX - lensX) * k,
              y: Math.sin(p.angle) * r,
              z: Math.cos(p.angle) * r * 0.65,
            };
          } else {
            const k = (p.t - 0.68) / 0.32;
            color = active.emissionColor;
            radius = 3.0;
            const spread = 52 * scatterFactor * k;
            pos = {
              x: cellX + (detX - cellX) * k,
              y: Math.sin(p.scatterAngle + tick * 0.4) * spread,
              z: Math.cos(p.angle) * spread * 0.8,
            };
          }

          const proj = project(pos);
          return { ...proj, color, radius };
        });

        projectedPhotons
          .sort((a, b) => b.z - a.z)
          .forEach((p) => {
            const pr = Math.max(1.4, p.radius * p.scale);
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, pr * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `${p.color}33`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(p.sx, p.sy, pr, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
          });

        // 7. 3D Projected Labels
        const fontSize = Math.max(9, Math.min(12, Math.round(w / 62)));
        ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = darkNow ? "rgba(255,255,255,0.72)" : "rgba(67,20,7,0.78)";

        const lSrc = project({ x: srcX - 4, y: 38, z: 0 });
        const lLens = project({ x: lensX, y: lensR + 18, z: 0 });
        const lCell = project({ x: cellX, y: cellR + 20, z: 0 });
        const lDet = project({ x: detX, y: Math.min(h * 0.2, 48) + 18, z: 0 });

        ctx.fillText("LASER", lSrc.sx, lSrc.sy);
        ctx.fillText("LENS", lLens.sx, lLens.sy);
        ctx.fillText("BIO-CELL", lCell.sx, lCell.sy);
        ctx.fillText("DETECTOR", lDet.sx, lDet.sy);
        ctx.textAlign = "left";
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
  }, [active, scattering]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-lg"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-15"
          style={{ background: "var(--accent)" }}
        />

        <div className="p-6 sm:p-8 lg:p-10 space-y-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EA580C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>360° 3D Optical Simulation • Exploring Life Through Light</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#431407]">
                The Journey of a <span className="text-orange-kinetic">Photon</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-orange-950/75 leading-relaxed">
                Drag the 3D optical bench 360° in any direction, scroll to zoom, and switch modalities
                to inspect how coherent light propagates from laser source to detector.
              </p>
            </div>

            {/* Scattering Slider */}
            <div className="flex items-center gap-3 rounded-2xl border border-orange-200 bg-[#FFFBF5] px-4 py-2.5 w-full sm:w-auto self-start lg:self-auto">
              <Layers className="h-4 w-4 text-[#EA580C] shrink-0" />
              <div className="space-y-0.5 flex-1 sm:flex-initial">
                <div className="flex items-center justify-between gap-4 text-[11px] font-semibold text-[#431407]">
                  <span>Tissue Scattering</span>
                  <span className="font-mono text-[#EA580C]">{scattering}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={scattering}
                  onChange={(e) => setScattering(Number(e.target.value))}
                  aria-label="Tissue scattering intensity"
                  className="w-full sm:w-36 accent-orange-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Modality Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MODALITIES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`text-left rounded-2xl p-4 border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-[#FFF7ED] border-[#EA580C] shadow-md -translate-y-0.5"
                      : "bg-[#FFFBF5] border-orange-200 hover:border-[#EA580C]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${item.beamColor}22`,
                        color: item.beamColor,
                      }}
                    >
                      {item.badge}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: isSelected ? item.emissionColor : "rgba(120,113,108,0.3)",
                      }}
                    />
                  </div>
                  <div className="mt-2.5 font-bold text-sm text-[#431407]">{item.title}</div>
                  <div className="text-xs text-orange-950/75 mt-0.5">{item.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* 360° Interactive 3D Optical Bench Canvas + Telemetry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              className={`lg:col-span-8 relative rounded-2xl border border-orange-200 overflow-hidden h-[260px] sm:h-[340px] ${
                isDark ? "bg-[#090504]" : "bg-[#FFFBF5]"
              }`}
            >
              <canvas
                ref={canvasRef}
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
                className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
              />
              <div
                className={`pointer-events-none absolute top-3 left-3 inline-flex items-center gap-2 rounded-lg backdrop-blur px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-mono border ${
                  isDark
                    ? "bg-black/60 text-stone-200 border-white/10"
                    : "bg-white/90 text-[#431407] border-orange-200"
                }`}
              >
                <Rotate3d className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>DRAG 360° • SCROLL ZOOM</span>
              </div>

              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoSpin((v) => !v)}
                  aria-label={autoSpin ? "Pause 360 rotation" : "Auto-spin 360"}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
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
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                    isDark
                      ? "bg-black/70 hover:bg-black/90 text-white border-white/15"
                      : "bg-white/90 hover:bg-white text-[#431407] border-orange-200"
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-orange-200 bg-[#FFFBF5] p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C]">
                  Optical Telemetry
                </div>
                <h3 className="mt-1 text-xl font-bold text-[#431407]">{active.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-orange-950/75 leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-orange-200">
                <div className="rounded-xl bg-white p-3 border border-orange-200">
                  <div className="flex items-center gap-1.5 text-[11px] text-orange-900/70">
                    <Zap className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>Excitation</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#431407]">{active.wavelength}</div>
                </div>
                <div className="rounded-xl bg-white p-3 border border-orange-200">
                  <div className="flex items-center gap-1.5 text-[11px] text-orange-900/70">
                    <Layers className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>Penetration</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#431407]">{active.penetration}</div>
                </div>
                <div className="rounded-xl bg-white p-3 border border-orange-200">
                  <div className="flex items-center gap-1.5 text-[11px] text-orange-900/70">
                    <Eye className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>Resolution</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#431407]">{active.resolution}</div>
                </div>
                <div className="rounded-xl bg-white p-3 border border-orange-200">
                  <div className="flex items-center gap-1.5 text-[11px] text-orange-900/70">
                    <Activity className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>Clinical Use</span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-[#431407] leading-snug">
                    {active.application}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
