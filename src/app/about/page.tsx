import React from "react";
import { VANDERBILT_INFO } from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">About Vanderbilt</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">{VANDERBILT_INFO.fullName}</h1>
        <p className="text-base text-slate-600 leading-relaxed">{VANDERBILT_INFO.vision}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InteractiveCard className="p-6 space-y-2 h-full">
          <h2 className="text-lg font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
            Our Mission
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{VANDERBILT_INFO.mission}</p>
        </InteractiveCard>
        <InteractiveCard className="p-6 space-y-2 h-full">
          <h2 className="text-lg font-bold text-[#431407] group-hover:text-[#EA580C] transition-colors">
            Ecosystem Partners
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-600">
            {VANDERBILT_INFO.partners.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </InteractiveCard>
      </div>
    </div>
  );
}
