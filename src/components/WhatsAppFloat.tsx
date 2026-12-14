"use client";

import React from "react";
import { motion } from "framer-motion";

export function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/917505717444?text=Hello%20Vanderbilt%20BioPhotonics%20Team%2C%20I%20would%20like%20to%20inquire%20about%20biophotonics%20grants%20and%20collaborations."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.95 }}
      style={{
        background: "linear-gradient(135deg, var(--accent), var(--accent-strong))",
        boxShadow: "0 12px 28px -6px rgba(var(--accent-rgb), 0.48)",
      }}
      className="group fixed bottom-5 right-5 z-50 flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full text-white transition-all"
    >
      {/* Subtle theme pulse halo */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: "var(--accent)" }}
        className="pointer-events-none absolute inset-0 rounded-full opacity-35 animate-ping"
      />

      {/* Desktop Hover Tooltip */}
      <span className="pointer-events-none hidden sm:block absolute right-16 whitespace-nowrap rounded-lg border border-orange-200 bg-white text-[#431407] text-xs font-semibold px-3 py-1.5 shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        Chat on WhatsApp
      </span>

      {/* Official WhatsApp SVG */}
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 relative z-10 fill-current"
        aria-hidden="true"
      >
        <path d="M19.11 17.21c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.19.29-.76.95-.93 1.15-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.49.1-.19.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.18-.24-.58-.48-.5-.66-.51h-.56c-.19 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.19 3.03c.15.19 2.06 3.15 4.99 4.41.7.3 1.24.48 1.66.62.7.22 1.33.19 1.83.12.56-.08 1.72-.7 1.96-1.38.24-.68.24-1.27.17-1.38-.07-.12-.27-.19-.56-.34z" />
        <path d="M16.03 3C8.86 3 3.03 8.83 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.65-1.74A12.93 12.93 0 0 0 16.03 29C23.2 29 29 23.17 29 16S23.2 3 16.03 3zm0 23.62c-2.07 0-4.1-.55-5.87-1.6l-.42-.25-3.95 1.03 1.05-3.85-.27-.4A10.56 10.56 0 0 1 5.42 16c0-5.85 4.76-10.62 10.61-10.62 5.85 0 10.62 4.77 10.62 10.62s-4.77 10.62-10.62 10.62z" />
      </svg>
    </motion.a>
  );
}
