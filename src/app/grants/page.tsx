"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { GRANT_SCHEMES, type GrantScheme } from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";
import { GrantModal } from "@/components/GrantModal";

export default function GrantsPage() {
  const [selectedGrant, setSelectedGrant] = useState<GrantScheme | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
          Funding Opportunities
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">
          Grant Schemes <span className="text-orange-kinetic">(TRL 4 → TRL 7)</span>
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Targeted financial and mentorship instruments accelerating biophotonic innovations from TRL 4 proof-of-concept to TRL 7 clinical readiness. Click any grant card for full details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GRANT_SCHEMES.map((g, idx) => (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            onClick={() => setSelectedGrant(g)}
            className="cursor-pointer"
          >
            <InteractiveCard className="overflow-hidden h-full">
              <div className="h-52 overflow-hidden relative bg-black">
                <img
                  src={g.image}
                  alt={g.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 text-orange-300 font-mono text-xs font-bold border border-orange-400/30">
                  {g.code} • {g.trlRange}
                </span>
              </div>
              <div className="p-7 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Duration: {g.duration}</span>
                  <span className="text-[#EA580C] font-bold">{g.fundingCap}</span>
                </div>
                <h2 className="text-2xl font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
                  {g.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{g.summary}</p>
                <div className="space-y-2 pt-2 border-t border-orange-100">
                  {g.supportPillars.map((s) => (
                    <div key={s} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs font-semibold text-[#EA580C] pt-1">
                  Inspect Grant &amp; TRL Details →
                </div>
              </div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>

      <GrantModal grant={selectedGrant} onClose={() => setSelectedGrant(null)} />
    </div>
  );
}
