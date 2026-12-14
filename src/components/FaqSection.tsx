"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, HelpCircle, Plus, Search, Sparkles } from "lucide-react";

interface FaqItem {
  category: "Grants & TRL" | "Biophotonics Tech" | "Labs & Collaboration";
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Grants & TRL",
    question: "What is the difference between the Accelerator (A-Grant) and Translational (T-Grant)?",
    answer:
      "The A-Grant supports TRL 4–5 teams moving from optical bench proof-of-concept to miniaturized engineering prototypes and IP filing. The T-Grant targets TRL 6–7 projects ready for multi-center hospital clinical pilots, regulatory readiness, and OEM manufacturing handoff.",
  },
  {
    category: "Biophotonics Tech",
    question: "Which optical imaging and spectroscopy modalities are supported at the Center?",
    answer:
      "Our core divisions span Fluorescence Confocal & MINFLUX Nanoscopy (488–640 nm), label-free Raman Spectroscopy (785 nm), Swept-Source Optical Coherence Tomography (1060–1310 nm), NIR-II Photoacoustic Tomography, and Photodynamic Therapy (660 nm).",
  },
  {
    category: "Labs & Collaboration",
    question: "Can external academic PIs, startups, or clinicians access Vanderbilt BioPhotonics core facilities?",
    answer:
      "Yes. External MedTech startups, hospital clinicians, and partner universities can collaborate through joint grant proposals, sponsored optical bench validation, or scheduled access to our cleanroom micro-optics and clinical phantom testing suites.",
  },
  {
    category: "Grants & TRL",
    question: "What support is provided beyond capital funding for grant awardees?",
    answer:
      "Awardees receive dedicated optical engineering mentorship, preclinical phantom & tissue-bank validation, regulatory pathway guidance (CDSCO / FDA 510(k)), IP prosecution support, and direct introductions to clinical trial sites and MedTech OEMs.",
  },
  {
    category: "Biophotonics Tech",
    question: "Why do NIR-I and NIR-II wavelengths penetrate deeper into biological tissue?",
    answer:
      "Between 650 nm and 1700 nm (the NIR-I and NIR-II optical transparency windows), absorption by hemoglobin, melanin, and water drops significantly while Rayleigh scattering decreases, allowing non-invasive imaging several millimeters deep.",
  },
  {
    category: "Labs & Collaboration",
    question: "How can our research team apply or schedule a technical consultation?",
    answer:
      "Visit the Grant Schemes page to review current Call for Proposals timelines, or submit a collaboration inquiry via the Contact page with your target clinical application, current TRL stage, and optical modality.",
  },
];

const CATEGORIES = ["All", "Grants & TRL", "Biophotonics Tech", "Labs & Collaboration"] as const;

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = activeCategory === "All" || item.category === activeCategory;
      const queryOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [activeCategory, query]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-orange-200 bg-white p-5 sm:p-8 lg:p-10 shadow-sm"
      >
        {/* Subtle decorative ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none -top-28 -left-28 absolute h-72 w-72 rounded-full blur-3xl opacity-15"
          style={{ background: "var(--accent)" }}
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Editorial Header, Search, Category Filters & CTA */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EA580C]">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Knowledge Base</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#431407] leading-tight">
                Biophotonics &amp;{" "}
                <span className="text-orange-kinetic">Translation FAQs</span>
              </h2>
              <p className="mt-2 text-sm text-orange-950/75 leading-relaxed">
                Explore answers on TRL grant funding, optical tissue windows, core lab access, and
                clinical validation pathways.
              </p>
            </div>

            {/* Live Search Box */}
            <div className="relative">
              <Search className="h-4 w-4 text-[#EA580C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Search TRL, OCT, Raman, labs..."
                aria-label="Search FAQs"
                className="w-full rounded-2xl border border-orange-200 bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#431407] placeholder:text-orange-900/50 focus:outline-none focus:border-[#EA580C] transition-colors"
              />
            </div>

            {/* Category Filter Pills with Counts */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = cat === activeCategory;
                const count =
                  cat === "All"
                    ? FAQ_ITEMS.length
                    : FAQ_ITEMS.filter((i) => i.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setOpenIndex(0);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#F97316] text-white border-[#F97316] shadow-sm scale-[1.02]"
                        : "bg-[#FFFBF5] text-[#431407] border-orange-200 hover:border-[#EA580C]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                        active ? "bg-white/20 text-white" : "bg-orange-100 text-[#EA580C]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stylish Consultation CTA Card */}
            <div className="rounded-2xl border border-orange-200 bg-gradient-to-br from-[#FFFBF5] to-[#FFF7ED] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EA580C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NEED TECHNICAL GUIDANCE?</span>
              </div>
              <p className="text-xs text-orange-950/75 leading-relaxed">
                Connect with our optical engineering &amp; clinical translation team for custom TRL
                reviews.
              </p>
              <Link
                href="/contact"
                className="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] transition shadow-sm"
              >
                <span>Ask Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Stylish Numbered Accordion Cards */}
          <div className="lg:col-span-8 space-y-3.5">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-orange-200 bg-[#FFFBF5] p-8 text-center space-y-2">
                <div className="text-sm font-bold text-[#431407]">No matching questions found</div>
                <p className="text-xs text-orange-950/75">
                  Try clearing your search or switching back to &ldquo;All&rdquo; categories.
                </p>
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isOpen = openIndex === idx;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <motion.div
                    key={item.question}
                    layout
                    transition={{ duration: 0.25 }}
                    whileHover={{
                      y: -15,
                      scale: 1.03,
                      rotateY: 5,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                      transition: { duration: 0.4, ease: "easeOut" },
                    }}
                    style={{ transformPerspective: 1200 }}
                    className={`group rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#FFF7ED] border-[#EA580C] shadow-md"
                        : "bg-[#FFFBF5] border-orange-200 hover:border-[#F97316]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-start sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                        <span
                          className={`mt-0.5 shrink-0 font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg border transition-colors ${
                            isOpen
                              ? "bg-[#F97316] text-white border-[#F97316]"
                              : "bg-white text-[#EA580C] border-orange-200 group-hover:border-[#EA580C]"
                          }`}
                        >
                          {num}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#EA580C]">
                            {item.category}
                          </span>
                          <div className="text-sm sm:text-base font-bold text-[#431407] leading-snug">
                            {item.question}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isOpen
                            ? "bg-[#F97316] text-white border-[#F97316] rotate-45"
                            : "bg-white text-[#EA580C] border-orange-200 group-hover:border-[#EA580C]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-5 pb-5 pt-2 sm:pl-[4.25rem] text-xs sm:text-sm text-orange-950/75 leading-relaxed">
                            <div className="pt-3 border-t border-orange-200/70">{item.answer}</div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
