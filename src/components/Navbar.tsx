"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Palette, Sun, X } from "lucide-react";
import { COLOR_THEMES, useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Grant Schemes", href: "/grants" },
  { label: "Focus Areas", href: "/focus-areas" },
  { label: "Teams", href: "/team" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { theme, colorTheme, toggleTheme, setColorTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-[#FFFBF5]/95 backdrop-blur border-b border-orange-100">
      {/* Main Nav Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#F97316] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shrink-0">
            V
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-bold text-xs sm:text-base text-[#431407] truncate">
              Vanderbilt <span className="text-[#F97316]">• BioPhotonics</span>
            </div>
            <div className="text-[11px] text-orange-800/70 hidden xl:block">
              Centre of Excellence in Biophotonics &amp; MedTech
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 py-1.5 rounded-lg transition-colors duration-200 hover:bg-orange-100/80 whitespace-nowrap ${
                  active
                    ? "text-[#EA580C] bg-orange-100/60"
                    : "text-slate-700 hover:text-[#EA580C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Instant Multi-Color Theme Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-orange-200 bg-white text-xs font-semibold text-[#431407] hover:border-[#F97316] hover:scale-105 transition-all duration-200 cursor-pointer"
              aria-label="Choose Color Theme"
              title="Choose Color Theme"
            >
              <Palette className="h-3.5 w-3.5 text-[#EA580C]" />
              <span
                className="w-3 h-3 rounded-full border border-black/10"
                style={{
                  background:
                    COLOR_THEMES.find((c) => c.id === colorTheme)?.hex ?? "#f97316",
                }}
              />
            </button>

            {paletteOpen && (
              <div className="absolute right-0 mt-2 w-52 max-h-[70vh] overflow-y-auto rounded-xl border border-orange-200 bg-white p-2 shadow-xl z-50 space-y-1">
                <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Solid &amp; Gradient Themes
                </div>
                {COLOR_THEMES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setColorTheme(c.id);
                      setPaletteOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      colorTheme === c.id
                        ? "bg-orange-100/60 text-[#EA580C] font-bold"
                        : "text-[#431407] hover:bg-orange-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                        style={{ background: c.hex }}
                      />
                      {c.label}
                    </span>
                    {colorTheme === c.id && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-orange-200 bg-white text-xs font-semibold text-[#431407] hover:border-[#F97316] hover:scale-105 transition-all duration-200 cursor-pointer"
            aria-label="Toggle Light/Dark Mode"
          >
            {theme === "light" ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[#EA580C]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F97316]" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <Link
            href="/login"
            className="hidden sm:inline-flex px-3 py-2 rounded-lg border border-orange-200 bg-white text-xs font-semibold text-[#431407] hover:border-[#F97316] hover:text-[#EA580C] transition-all duration-200 whitespace-nowrap"
          >
            Login
          </Link>

          <Link
            href="/grants"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] hover:scale-105 hover:shadow-md transition-all duration-200 shadow-sm whitespace-nowrap"
          >
            Apply for Grant
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg border border-orange-200 text-[#EA580C] bg-white"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-orange-200 bg-[#FFF7ED] px-4 py-3 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-1.5 text-sm font-medium text-slate-700 hover:text-[#EA580C]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="block py-1.5 text-sm font-semibold text-[#EA580C]"
          >
            Portal Login →
          </Link>
        </div>
      )}
    </header>
  );
}
