import React from "react";
import { FOCUS_AREAS } from "@/data/vanderbilt";

export default function FocusAreasPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">Thematic Pillars</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#431407]">Biophotonics Focus Areas</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FOCUS_AREAS.map((area) => (
          <div key={area.slug} className="bg-white rounded-2xl border border-orange-200 hover:-translate-y-1 hover:border-[#F97316] hover:shadow-lg transition-all duration-200 p-6 space-y-3">
            <div className="flex justify-between text-xs font-mono text-[#EA580C]">
              <span>{area.code}</span>
              <span>{area.wavelength}</span>
            </div>
            <h2 className="text-xl font-bold text-[#431407]">{area.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{area.summary}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {area.keyModalities.map((m) => (
                <span key={m} className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-100 text-slate-700 font-medium">
                  {m}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
