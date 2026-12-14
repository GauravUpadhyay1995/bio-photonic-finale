"use client";

import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Photon Hero", nm: "405 nm" },
  { id: "chamber-3d", label: "3D Chamber", nm: "488 nm" },
  { id: "photon-journey", label: "Photon Journey", nm: "532 nm" },
  { id: "spectral-explorer", label: "Spectral Window", nm: "660 nm" },
  { id: "models-360", label: "360° Models", nm: "785 nm" },
  { id: "grant-schemes", label: "Grant Schemes", nm: "850 nm" },
  { id: "focus-areas", label: "MedTech Pillars", nm: "1060 nm" },
  { id: "faq-section", label: "FAQs", nm: "1310 nm" },
];

export function WavelengthRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Wavelength Section Navigator"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 rounded-full border border-orange-200 bg-white/90 backdrop-blur-md px-2 py-3 shadow-lg"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec.id)}
            aria-label={`Jump to ${sec.label} (${sec.nm})`}
            className="group relative flex items-center cursor-pointer focus:outline-none"
          >
            {/* Hover / Active Tooltip */}
            <span
              className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-[11px] font-mono shadow-md transition-all duration-200 ${
                isActive
                  ? "opacity-0 group-hover:opacity-100 translate-x-0 text-[#EA580C] font-bold"
                  : "opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 text-[#431407]"
              }`}
            >
              {sec.nm} • {sec.label}
            </span>

            {/* Wavelength Dot */}
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "w-3 h-3 bg-[#F97316] ring-4 ring-orange-200/70 scale-110"
                  : "w-2 h-2 bg-orange-300 hover:bg-[#EA580C] hover:scale-125"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
