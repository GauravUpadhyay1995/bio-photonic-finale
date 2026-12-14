"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = React.useRef<number | null>(null);

  const selected = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
          Media &amp; Microscopy Archive
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">
          Biophotonics Gallery &amp; <span className="text-orange-kinetic">Optical Labs</span>
        </h1>
        <p className="text-sm sm:text-base text-orange-950/75 max-w-2xl">
          Experimental fluorescence micrographs, ultrafast laser benches, NIR-II vascular reconstructions, and nanophotonic biosensor chips. Click any image to inspect full screen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.code}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <InteractiveCard className="overflow-hidden h-full">
              <div
                onClick={() => setSelectedIndex(idx)}
                className="relative h-64 overflow-hidden cursor-pointer bg-[#0a0a0c]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 text-orange-300 font-mono text-xs border border-orange-400/30">
                  {item.code}
                </div>
                <div className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h2 className="text-lg font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.caption}</p>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>

      {/* Interactive Lightbox Modal with Prev / Next */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full max-h-[92vh] flex flex-col rounded-2xl overflow-hidden bg-[#1a0f09] border border-orange-400/30 shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-orange-400/20 text-white shrink-0">
                <span className="font-mono text-xs text-orange-300 truncate pr-3">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length} • {selected.code} • {selected.title}
                </span>
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer shrink-0"
                  aria-label="Close Preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div
                className="relative bg-black h-[42vh] sm:h-[60vh] flex items-center justify-center overflow-hidden shrink-0 touch-pan-y select-none"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(delta) > 45) {
                    if (delta < 0) handleNext();
                    else handlePrev();
                  }
                }}
              >
                <div className="pointer-events-none absolute top-2.5 right-3 z-10 rounded-full bg-black/65 border border-white/15 px-2.5 py-0.5 text-[10px] font-mono text-orange-200">
                  SWIPE / ARROWS
                </div>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selected.code}
                    src={selected.image}
                    alt={selected.title}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.22 }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous Image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white border border-orange-400/30 hover:bg-[#F97316] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next Image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white border border-orange-400/30 hover:bg-[#F97316] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-orange-100/90 overflow-y-auto">
                <span className="flex-1 min-w-0">{selected.caption}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-3 py-1.5 rounded-lg border border-orange-400/30 text-xs font-mono text-orange-200 hover:bg-[#F97316] hover:text-white transition-colors cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-3 py-1.5 rounded-lg border border-orange-400/30 text-xs font-mono text-orange-200 hover:bg-[#F97316] hover:text-white transition-colors cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
