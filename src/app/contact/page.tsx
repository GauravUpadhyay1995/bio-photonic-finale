"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, RotateCcw } from "lucide-react";
import { VANDERBILT_INFO } from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("A-Grant Inquiry (TRL 4–6)");
  const [summary, setSummary] = useState("");
  const [refId, setRefId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setRefId(`VBP-2026-${randomCode}`);
  };

  const handleReset = () => {
    setRefId(null);
    setName("");
    setEmail("");
    setSummary("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="md:col-span-5 space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
          Contact CoE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#431407]">
          Connect with <span className="text-orange-kinetic">Vanderbilt • BioPhotonics</span>
        </h1>
        <p className="text-sm text-orange-950/75 leading-relaxed flex items-start gap-2">
          <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
          <span>{VANDERBILT_INFO.address}</span>
        </p>
        <div className="text-sm font-medium text-[#431407] flex items-center gap-2">
          <Mail className="h-4 w-4 text-[#EA580C] shrink-0" />
          <span>{VANDERBILT_INFO.email}</span>
        </div>
        <div className="text-sm font-medium text-[#431407] flex items-center gap-2">
          <Phone className="h-4 w-4 text-[#EA580C] shrink-0" />
          <span>{VANDERBILT_INFO.phone}</span>
        </div>
      </div>

      <div className="md:col-span-7">
        <InteractiveCard className="p-6 sm:p-8">
          {refId ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-mono font-bold text-[#EA580C]">
                <CheckCircle2 className="h-4 w-4" />
                <span>INQUIRY RECORDED • {refId}</span>
              </div>
              <h2 className="text-2xl font-bold text-[#431407]">
                Thank you, {name || "Investigator"}!
              </h2>
              <p className="text-sm text-orange-950/75 leading-relaxed">
                Your prototype inquiry for <strong>{topic}</strong> has been logged under reference{" "}
                <span className="font-mono font-bold text-[#EA580C]">{refId}</span>. In production,
                this dispatches directly to the Vanderbilt BioPhotonics review desk ({email || VANDERBILT_INFO.email}).
              </p>

              <div className="rounded-2xl border border-orange-200 bg-[#FFFBF5] p-4 text-xs space-y-1.5 text-orange-950/75">
                <div>
                  <strong className="text-[#431407]">Applicant:</strong> {name}
                </div>
                <div>
                  <strong className="text-[#431407]">Email:</strong> {email}
                </div>
                <div>
                  <strong className="text-[#431407]">Track:</strong> {topic}
                </div>
                {summary && (
                  <div>
                    <strong className="text-[#431407]">Summary:</strong> {summary}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-orange-200 bg-[#FFFBF5] text-xs font-semibold text-[#431407] hover:border-[#EA580C] transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>Submit Another Inquiry</span>
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C] font-bold">
                Proposal &amp; Lab Collaboration Form
              </div>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name / Principal Investigator"
                className="w-full p-3 rounded-xl border border-orange-200 bg-[#FFFBF5] text-[#431407] placeholder:text-orange-900/50 text-sm focus:outline-none focus:border-[#EA580C]"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Official Email Address"
                className="w-full p-3 rounded-xl border border-orange-200 bg-[#FFFBF5] text-[#431407] placeholder:text-orange-900/50 text-sm focus:outline-none focus:border-[#EA580C]"
              />
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full p-3 rounded-xl border border-orange-200 bg-[#FFFBF5] text-[#431407] text-sm focus:outline-none focus:border-[#EA580C]"
              >
                <option>A-Grant Inquiry (TRL 4–6)</option>
                <option>T-Grant Inquiry (TRL 5–7)</option>
                <option>Optical Lab Access / Collaboration</option>
              </select>
              <textarea
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief summary of your biophotonics innovation..."
                className="w-full p-3 rounded-xl border border-orange-200 bg-[#FFFBF5] text-[#431407] placeholder:text-orange-900/50 text-sm focus:outline-none focus:border-[#EA580C]"
              />
              <button
                type="submit"
                className="btn-shine w-full py-3 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition cursor-pointer shadow-sm"
              >
                Submit Inquiry →
              </button>
            </form>
          )}
        </InteractiveCard>
      </div>
    </div>
  );
}
