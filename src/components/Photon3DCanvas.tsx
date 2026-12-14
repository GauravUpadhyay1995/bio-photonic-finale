"use client";

import React, { useEffect, useRef, useState } from "react";

export function Photon3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  const resetFlagRef = useRef(false);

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
    let rotY = 0;
    let rotX = 0.25;
    let velY = 0;
    let velX = 0;
    let zoom = 1;
    let isDragging = false;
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
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      velY = dx * 0.01;
      velX = dy * 0.01;
      rotY += velY;
      rotX += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoom = Math.min(1.65, Math.max(0.65, zoom - e.deltaY * 0.0008));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    interface Point3D {
      x: number;
      y: number;
      z: number;
      color: string;
      size: number;
    }

    const points: Point3D[] = [];
    const nSphere = 56;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nSphere; i++) {
      const y = 1 - (i / (nSphere - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = golden * i;
      points.push({
        x: Math.cos(theta) * rad * 75,
        y: y * 75,
        z: Math.sin(theta) * rad * 75,
        color: i % 3 === 0 ? "#EA580C" : i % 3 === 1 ? "#F97316" : "#0284C7",
        size: 3.5,
      });
    }

    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      points.push({
        x: Math.cos(a) * 125,
        y: Math.sin(a) * 28,
        z: Math.sin(a) * 125,
        color: "#F97316",
        size: 2.5,
      });
    }

    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      points.push({
        x: Math.cos(a) * 115,
        y: Math.cos(a) * 58,
        z: Math.sin(a) * 115,
        color: "#0284C7",
        size: 2.3,
      });
    }

    const draw = () => {
      if (visible) {
        if (resetFlagRef.current) {
          rotX = 0.25;
          rotY = 0;
          velX = 0;
          velY = 0;
          zoom = 1;
          resetFlagRef.current = false;
        }

        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const fov = 320;
        const scaleFactor = (Math.min(w, h) / 290) * zoom;

        ctx.clearRect(0, 0, w, h);

        if (!isDragging) {
          rotY += velY + (autoSpinRef.current ? 0.008 : 0);
          rotX += velX;
          velY *= 0.94;
          velX *= 0.94;
        }

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const projected = points.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;

          const perspective = fov / (fov + z2 + 120);
          return {
            sx: cx + x1 * perspective * scaleFactor,
            sy: cy + y2 * perspective * scaleFactor,
            z: z2,
            r: Math.max(0.8, p.size * perspective * scaleFactor),
            alpha: Math.min(1, Math.max(0.18, (140 - z2) / 240)),
            color: p.color,
          };
        });

        projected.sort((a, b) => b.z - a.z);

        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 70 * scaleFactor);
        grad.addColorStop(0, "rgba(249, 115, 22, 0.28)");
        grad.addColorStop(0.6, "rgba(2, 132, 199, 0.10)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 70 * scaleFactor, 0, Math.PI * 2);
        ctx.fill();

        projected.forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pt.alpha;
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-xs font-mono">
        <span className="text-orange-900/70">DRAG TO ROTATE 360° • SCROLL TO ZOOM</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((v) => !v)}
            className="px-2 py-0.5 rounded border border-orange-300 bg-white/80 text-[#EA580C] hover:bg-white cursor-pointer"
          >
            Auto-Spin: {autoSpin ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => {
              resetFlagRef.current = true;
            }}
            className="px-2 py-0.5 rounded border border-orange-300 bg-white/80 text-[#431407] hover:bg-white cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        style={{ touchAction: "none" }}
        className="w-full h-64 sm:h-72 cursor-grab active:cursor-grabbing block select-none"
      />
    </div>
  );
}
