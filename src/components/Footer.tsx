"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { VANDERBILT_INFO } from "@/data/vanderbilt";

const IIT_DELHI_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=IIT+Delhi,+Hauz+Khas,+New+Delhi";
const IIT_DELHI_EMBED_URL =
  "https://www.google.com/maps?q=IIT+Delhi,+Hauz+Khas,+New+Delhi&output=embed";

export function Footer() {
  const [showMap, setShowMap] = useState(false);

  return (
    <footer className="bg-[#FFF7ED] text-[#431407] border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
        <div className="md:col-span-5 space-y-3">
          <div className="text-[#F97316] font-bold text-base sm:text-lg">{VANDERBILT_INFO.fullName}</div>
          <p className="text-xs leading-relaxed text-orange-950/75">{VANDERBILT_INFO.vision}</p>
          <div className="text-xs text-[#C2410C] font-medium pt-1">
            IIT Delhi, Hauz Khas, New Delhi — 110016
          </div>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMap((v) => !v)}
              aria-expanded={showMap}
              className="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] hover:scale-105 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{showMap ? "Hide Map" : "View on Map"}</span>
            </button>
            <a
              href={IIT_DELHI_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EA580C] hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs border-t border-orange-200/60 pt-5 md:border-t-0 md:pt-0">
          <div className="text-[#EA580C] font-semibold uppercase tracking-wider mb-2">Quick Links</div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            <Link href="/about" className="hover:text-[#EA580C] hover:translate-x-1 transition-all duration-200">About CoE</Link>
            <Link href="/grants" className="hover:text-[#EA580C] hover:translate-x-1 transition-all duration-200">A-Grant &amp; T-Grant</Link>
            <Link href="/focus-areas" className="hover:text-[#EA580C] hover:translate-x-1 transition-all duration-200">Focus Areas</Link>
            <Link href="/team" className="hover:text-[#EA580C] hover:translate-x-1 transition-all duration-200">Leadership &amp; Team</Link>
          </div>
        </div>

        <div className="md:col-span-4 space-y-2 text-xs border-t border-orange-200/60 pt-5 md:border-t-0 md:pt-0">
          <div className="text-[#EA580C] font-semibold uppercase tracking-wider mb-2">Contact Office</div>
          <div className="break-all">
            Email: <span className="text-[#C2410C] font-medium">{VANDERBILT_INFO.email}</span>
          </div>
          <div>Phone: {VANDERBILT_INFO.phone}</div>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block px-4 py-2 rounded-lg bg-[#F97316] text-white font-semibold hover:bg-[#EA580C] hover:scale-105 hover:shadow-md transition-all duration-200"
            >
              Submit Inquiry →
            </Link>
          </div>
        </div>
      </div>

      {/* Inline Location Map inside Footer Section */}
      <AnimatePresence initial={false}>
        {showMap && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
              <div className="rounded-2xl border border-orange-200 bg-white overflow-hidden shadow-sm">
                <div className="px-4 py-2.5 border-b border-orange-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#431407]">
                    <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>IIT Delhi — Hauz Khas, New Delhi (110016)</span>
                  </span>
                  <a
                    href={IIT_DELHI_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <iframe
                  title="IIT Delhi Location Map"
                  src={IIT_DELHI_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-56 sm:h-72 border-0 block"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-t border-orange-200/80 pt-4 pb-20 sm:pb-4 px-4 sm:px-6 text-center text-xs text-orange-900/70">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 {VANDERBILT_INFO.shortName} • Static Frontend Prototype</span>
          <span>
            Developed by{" "}
            <a
              href="https://grmindstech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#EA580C] hover:underline"
            >
              G.R.Minds Technologies
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
