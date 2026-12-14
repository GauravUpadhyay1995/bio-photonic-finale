"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

export function BiophotonicDivider() {
  const { theme, colorTheme } = useTheme();
  const isDark = theme === "dark";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, active: false });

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

    const accentRgb =
      getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() ||
      "249, 115, 22";

    let t = 0;

    const draw = () => {
      if (visible) {
        t += 0.032;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const midY = h * 0.5;
        const focusX = pointerRef.current.active ? pointerRef.current.x * w : w * 0.5;

        // Draw 3 interfering biophotonic wavefront ribbons
        const waves = [
          { freq: 0.014, speed: 1.0, amp: h * 0.28, color: `rgba(${accentRgb}, ${isDark ? 0.85 : 0.9})`, lw: 1.9 },
          { freq: 0.021, speed: -1.35, amp: h * 0.22, color: isDark ? "rgba(34, 211, 238, 0.72)" : "rgba(2, 132, 199, 0.65)", lw: 1.4 },
          { freq: 0.009, speed: 0.65, amp: h * 0.16, color: `rgba(${accentRgb}, ${isDark ? 0.35 : 0.42})`, lw: 1.1 },
        ];

        waves.forEach((wave) => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 4) {
            const normX = x / w;
            // Smooth edge fade + caustic pinch near cursor/center
            const edgeFade = Math.sin(normX * Math.PI);
            const distToFocus = Math.abs(x - focusX) / Math.max(1, w * 0.28);
            const causticBoost = 1 + 0.55 * Math.exp(-distToFocus * distToFocus);

            const y =
              midY +
              Math.sin(x * wave.freq + t * wave.speed) *
                Math.cos(x * 0.004 - t * 0.5) *
                wave.amp *
                edgeFade *
                causticBoost;

            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = wave.color;
          ctx.lineWidth = wave.lw;
          ctx.stroke();
        });

        // Surfing photon nodes along the primary interference wave
        for (let i = 0; i < 7; i++) {
          const phase = ((t * 0.14 + i / 7) % 1);
          const px = phase * w;
          const edgeFade = Math.sin(phase * Math.PI);
          const distToFocus = Math.abs(px - focusX) / Math.max(1, w * 0.28);
          const causticBoost = 1 + 0.55 * Math.exp(-distToFocus * distToFocus);

          const py =
            midY +
            Math.sin(px * 0.014 + t) *
              Math.cos(px * 0.004 - t * 0.5) *
              (h * 0.28) *
              edgeFade *
              causticBoost;

          const alpha = edgeFade * (isDark ? 0.95 : 0.95);
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${alpha * 0.25})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? `rgba(${accentRgb}, ${alpha})` : isDark ? `rgba(34,211,238,${alpha})` : `rgba(2,132,199,${alpha})`;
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
      window.removeEventListener("resize", resize);
    };
  }, [isDark, colorTheme]);

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 py-2"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="w-full h-14 sm:h-16 block"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0%, black 14%, black 86%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      />
    </div>
  );
}
