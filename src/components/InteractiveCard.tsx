"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
}

export function InteractiveCard({ children, className = "" }: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, hovered: false });
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    rafRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      setCoords({ x, y, hovered: true });
      rafRef.current = null;
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, hovered: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        y: -15,
        scale: 1.03,
        rotateY: 5,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        transition: { duration: 0.4, ease: "easeOut" },
      }}
      style={{ transformPerspective: 1200 }}
      className={`group relative overflow-hidden rounded-2xl border border-orange-200/80 bg-white transition-colors duration-200 ease-out hover:border-[#F97316] ${className}`}
    >
      {/* Top Animated Theme Accent Sweep */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
        style={{ background: "linear-gradient(90deg, var(--accent-soft), var(--accent), var(--accent-strong))" }}
      />

      {/* Mouse-Tracking Theme Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(var(--accent-rgb), 0.10), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
