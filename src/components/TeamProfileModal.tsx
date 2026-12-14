"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Microscope, X } from "lucide-react";
import type { TeamMember } from "@/data/vanderbilt";

interface TeamProfileModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function TeamProfileModal({ member, onClose }: TeamProfileModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (member) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [member, onClose]);

  return (
    <AnimatePresence>
      {member && (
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
            className="relative max-w-md sm:max-w-xl md:max-w-2xl w-full rounded-3xl bg-white border border-orange-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Top Orange Accent Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-[#FDBA74] via-[#F97316] to-[#EA580C]" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Profile"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full bg-orange-50 border border-orange-200 text-[#431407] hover:bg-[#F97316] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-5 sm:p-8 space-y-4 sm:space-y-5">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.08 }}
                  className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#F97316] shadow-md shrink-0"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <div className="space-y-1.5 pt-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-[11px] font-mono text-[#EA580C]">
                    <Award className="h-3 w-3" />
                    <span>{member.affiliation}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#431407]">{member.name}</h2>
                  <div className="text-sm font-semibold text-[#EA580C]">{member.role}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFBF5] border border-orange-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EA580C]">
                  <Microscope className="h-3.5 w-3.5" />
                  <span>Division: {member.division}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/focus-areas"
                  onClick={onClose}
                  className="text-xs font-semibold text-[#EA580C] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Research Division</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="btn-shine px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] transition shadow-sm"
                >
                  Collaborate with PI
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
