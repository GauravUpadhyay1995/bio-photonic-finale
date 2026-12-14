"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, X } from "lucide-react";
import type { CoEEvent } from "@/data/vanderbilt";
import { EventCountdown } from "@/components/EventCountdown";

interface EventModalProps {
  event: CoEEvent | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (event) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md sm:max-w-2xl md:max-w-3xl lg:max-w-4xl w-full rounded-3xl bg-white border border-orange-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-40 sm:h-56 lg:h-64 bg-black overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Event Modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-[#F97316] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-black/75 text-orange-300 font-mono text-xs border border-orange-400/30">
                {event.category}
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono text-[#EA580C]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {event.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                  {event.location}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#431407]">{event.title}</h2>
              <EventCountdown date={event.date} variant="featured" label="Time Remaining" />
              <p className="text-sm text-slate-600 leading-relaxed">{event.summary}</p>

              <div className="pt-3 flex items-center justify-between gap-3 border-t border-orange-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-slate-500 hover:text-[#431407] cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="btn-shine px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] transition shadow-sm"
                >
                  Register / Inquire →
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
