"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Download, Rocket, X } from "lucide-react";
import type { GrantScheme } from "@/data/vanderbilt";

interface GrantModalProps {
  grant: GrantScheme | null;
  onClose: () => void;
}

export function GrantModal({ grant, onClose }: GrantModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (grant) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [grant, onClose]);

  return (
    <AnimatePresence>
      {grant && (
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
            className="relative max-w-xl w-full rounded-3xl bg-white border border-orange-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-40 sm:h-48 bg-black overflow-hidden">
              <img
                src={grant.image}
                alt={grant.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Grant Modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-[#F97316] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 text-orange-300 font-mono text-xs font-bold border border-orange-400/30">
                <Rocket className="h-3.5 w-3.5" />
                <span>{grant.code} • {grant.trlRange}</span>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-slate-500">Duration: {grant.duration}</span>
                <span className="text-[#EA580C] font-bold">{grant.fundingCap}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#431407]">{grant.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{grant.summary}</p>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs font-mono text-slate-500">
                  <span>TRL Readiness Target</span>
                  <span className="text-[#EA580C] font-bold">{grant.trlRange}</span>
                </div>
                <div className="h-2 rounded-full bg-orange-100 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: grant.id === "a-grant" ? "68%" : "88%" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#FB923C] to-[#EA580C]"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFBF5] border border-orange-200 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Support Beyond Capital
                </div>
                {grant.supportPillars.map((s) => (
                  <div key={s} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>

              <div className="text-xs text-slate-500">
                <strong>Eligibility:</strong> {grant.eligibility}
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-orange-100">
                <button
                  type="button"
                  onClick={() => {
                    const content = [
                      `VANDERBILT • BIOPHOTONICS GRANT GUIDELINES`,
                      `==========================================`,
                      `Scheme: ${grant.name} (${grant.code})`,
                      `TRL Range: ${grant.trlRange}`,
                      `Duration: ${grant.duration}`,
                      `Funding Cap: ${grant.fundingCap}`,
                      ``,
                      `Overview:`,
                      grant.summary,
                      ``,
                      `Support Pillars:`,
                      ...grant.supportPillars.map((s) => `- ${s}`),
                      ``,
                      `Eligibility: ${grant.eligibility}`,
                    ].join("\n");
                    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `Vanderbilt-${grant.code}-Guidelines.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-orange-200 bg-[#FFFBF5] text-xs font-semibold text-[#431407] hover:border-[#EA580C] transition cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>Download Guidelines</span>
                </button>
                <div className="flex items-center gap-3 ml-auto">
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
                    Apply for {grant.code} →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
