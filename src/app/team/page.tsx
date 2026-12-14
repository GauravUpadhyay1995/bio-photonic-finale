"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TEAM_MEMBERS, type TeamMember } from "@/data/vanderbilt";
import { TeamProfileModal } from "@/components/TeamProfileModal";

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
          Governance &amp; Faculty
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">
          Leadership &amp; <span className="text-orange-kinetic">Principal Investigators</span>
        </h1>
        <p className="text-sm text-orange-950/70">
          Click any investigator card to inspect their full research profile and division.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" style={{ perspective: 1200 }}>
        {TEAM_MEMBERS.map((m, idx) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 40, scale: 0.92, rotateY: 12 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.65, delay: idx * 0.08, ease: "easeOut" }}
            whileHover={{
              y: -15,
              scale: 1.03,
              rotateY: 5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              transition: { duration: 0.4, ease: "easeOut" },
            }}
            onClick={() => setSelectedMember(m)}
            className="group relative overflow-hidden rounded-3xl border border-orange-200 bg-white p-6 sm:p-7 shadow-lg cursor-pointer transition-colors hover:border-[#F97316]"
          >
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <motion.div
                whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-xl group-hover:border-orange-400 transition-all duration-500 shrink-0"
              >
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </motion.div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#EA580C]">{m.affiliation}</div>
                <h2 className="text-xl font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
                  {m.name}
                </h2>
                <div className="text-sm font-semibold text-slate-700">{m.role}</div>
                <p className="text-sm text-slate-600 pt-1 leading-relaxed">{m.bio}</p>
                <div className="pt-1 text-xs font-semibold text-[#EA580C]">
                  View Full Profile →
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <TeamProfileModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </div>
  );
}
