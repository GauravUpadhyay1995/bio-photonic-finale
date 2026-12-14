"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

type PortalRole = "investigator" | "reviewer" | "lab";

const ROLES: { id: PortalRole; label: string; nm: string; clearance: string }[] = [
  { id: "investigator", label: "Principal Investigator", nm: "488 nm", clearance: "TRL 4–7 Grant Portal" },
  { id: "reviewer", label: "Grant Reviewer", nm: "785 nm", clearance: "Peer Evaluation Desk" },
  { id: "lab", label: "Core Lab Access", nm: "1060 nm", clearance: "Optical Bench Booking" },
];

export default function LoginPage() {
  const { theme, colorTheme } = useTheme();
  const isDark = theme === "dark";
  const [role, setRole] = useState<PortalRole>("investigator");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRole = ROLES.find((r) => r.id === role) ?? ROLES[0];

  // Optical Phase-Lock strength reacts to form completion
  const signalStrength =
    (email.includes("@") ? 45 : Math.min(35, email.length * 4)) +
    Math.min(55, password.length * 9);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let raf = 0;
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    obs.observe(canvas);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, r.width * dpr);
      canvas.height = Math.max(1, r.height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const accentRgb =
      getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() ||
      "249, 115, 22";

    let t = 0;

    const draw = () => {
      if (visible) {
        t += 0.025 + (authenticated ? 0.015 : 0);
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const baseR = Math.min(w, h) * 0.28;
        const lockFactor = authenticated ? 1 : Math.min(1, signalStrength / 100);

        // Concentric optical interferometer rings
        for (let ring = 0; ring < 4; ring++) {
          const r = baseR * (0.45 + ring * 0.26);
          ctx.beginPath();
          ctx.arc(cx, cy, r, t * (ring % 2 === 0 ? 1 : -1), t * (ring % 2 === 0 ? 1 : -1) + Math.PI * 1.55);
          ctx.strokeStyle = `rgba(${accentRgb}, ${0.22 + lockFactor * 0.55})`;
          ctx.lineWidth = ring === 3 ? 2 : 1.4;
          ctx.stroke();
        }

        // Orbiting photon lock nodes
        const nodes = 12;
        for (let i = 0; i < nodes; i++) {
          const angle = (i / nodes) * Math.PI * 2 + t * 0.7;
          const orbitR = baseR * (0.72 + Math.sin(t * 1.5 + i) * 0.14 * (1 - lockFactor * 0.6));
          const px = cx + Math.cos(angle) * orbitR;
          const py = cy + Math.sin(angle) * orbitR;

          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(${accentRgb}, ${0.08 + lockFactor * 0.18})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fillStyle =
            i % 3 === 0
              ? isDark
                ? "rgba(34, 211, 238, 0.9)"
                : "rgba(2, 132, 199, 0.9)"
              : `rgba(${accentRgb}, 0.95)`;
          ctx.fill();
        }

        // Center focal core
        const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, baseR * 0.55);
        glow.addColorStop(0, `rgba(${accentRgb}, ${0.35 + lockFactor * 0.4})`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * 0.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 8 + lockFactor * 4, 0, Math.PI * 2);
        ctx.fillStyle = authenticated ? "#10b981" : `rgba(${accentRgb}, 0.95)`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [isDark, colorTheme, signalStrength, authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setAuthenticated(true);
    }, 850);
  };

  const handleDemoFill = () => {
    setEmail("ananya.sen@vanderbilt-biophotonics.org");
    setPassword("photon-488nm-key");
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl sm:rounded-3xl border border-orange-200 bg-white shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left on Desktop / Second on Mobile: Live Optical Interferometer Chamber */}
        <div
          className={`order-2 lg:order-1 lg:col-span-6 p-4 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-orange-200 ${
            isDark ? "bg-[#0b0604]" : "bg-[#FFFBF5]"
          }`}
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] sm:text-[11px] font-mono font-bold text-[#EA580C]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>OPTICAL PHASE-LOCK PORTAL</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-[#431407]">
              Vanderbilt <span className="text-orange-kinetic">Research Access</span>
            </h1>
            <p className="text-xs sm:text-sm text-orange-950/75 leading-relaxed">
              Enter your investigator credentials to align the optical interferometer and unlock
              grant review, TRL submissions, and cleanroom lab scheduling.
            </p>
          </div>

          <div
            className={`relative my-4 sm:my-5 h-44 sm:h-60 rounded-2xl border border-orange-200 overflow-hidden ${
              isDark ? "bg-black/40" : "bg-white/60"
            }`}
          >
            <canvas ref={canvasRef} className="w-full h-full block" />
            <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] font-mono">
              <span
                className={`px-2 py-1 rounded-lg border ${
                  isDark
                    ? "bg-black/75 border-white/15 text-stone-200"
                    : "bg-white/90 border-orange-200 text-[#431407]"
                }`}
              >
                CHANNEL: {activeRole.nm}
              </span>
              <span
                className={`px-2 py-1 rounded-lg border font-bold ${
                  isDark
                    ? "bg-black/75 border-white/15 text-orange-300"
                    : "bg-white/90 border-orange-200 text-[#EA580C]"
                }`}
              >
                LOCK: {authenticated ? "100% VERIFIED" : `${Math.min(100, signalStrength)}%`}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-orange-950/75">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <ShieldCheck className="h-4 w-4 text-[#EA580C]" />
              <span>{activeRole.clearance}</span>
            </span>
            <span className="font-mono text-[11px] text-[#EA580C]">IIT Delhi • CoE Node</span>
          </div>
        </div>

        {/* Right on Desktop / First on Mobile: Role Switcher & Login Form */}
        <div className="order-1 lg:order-2 lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {authenticated ? (
              <motion.div
                key="authed"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>PHASE LOCK COMPLETE • SESSION ACTIVE</span>
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-[#431407]">
                    Welcome back, Researcher
                  </h2>
                  <p className="text-sm text-orange-950/75 mt-1">
                    Signed in as <strong className="text-[#431407]">{email}</strong> under{" "}
                    <span className="text-[#EA580C] font-semibold">{activeRole.label}</span>.
                  </p>
                </div>

                <div className="rounded-2xl border border-orange-200 bg-[#FFFBF5] p-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-orange-950/70">Clearance</span>
                    <span className="font-mono font-bold text-[#EA580C]">{activeRole.clearance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-orange-950/70">Optical Band</span>
                    <span className="font-mono font-bold text-[#431407]">{activeRole.nm}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/grants"
                    className="btn-shine inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-semibold hover:bg-[#EA580C] transition shadow-sm"
                  >
                    <span>Open Grant Schemes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthenticated(false);
                      setPassword("");
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-orange-200 bg-[#FFFBF5] text-xs font-semibold text-[#431407] hover:border-[#EA580C] transition cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5 text-[#EA580C]" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleLogin}
                className="space-y-5"
              >
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#EA580C] font-bold">
                    Select Portal Track
                  </div>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {ROLES.map((item) => {
                      const active = item.id === role;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRole(item.id)}
                          className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? "bg-[#FFF7ED] border-[#EA580C] shadow-sm"
                              : "bg-[#FFFBF5] border-orange-200 hover:border-[#EA580C]"
                          }`}
                        >
                          <div className="text-[10px] font-mono font-bold text-[#EA580C]">
                            {item.nm}
                          </div>
                          <div className="text-xs font-bold text-[#431407] truncate">
                            {item.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#431407] mb-1.5">
                      Institutional Email / ORCID
                    </label>
                    <div className="relative">
                      <Mail className="h-4 w-4 text-[#EA580C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="pi@vanderbilt-biophotonics.org"
                        className="w-full rounded-xl border border-orange-200 bg-[#FFFBF5] pl-10 pr-4 py-2.5 text-sm text-[#431407] placeholder:text-orange-900/50 focus:outline-none focus:border-[#EA580C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#431407] mb-1.5">
                      Optical Passkey
                    </label>
                    <div className="relative">
                      <Lock className="h-4 w-4 text-[#EA580C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        required
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter passkey"
                        className="w-full rounded-xl border border-orange-200 bg-[#FFFBF5] pl-10 pr-10 py-2.5 text-sm text-[#431407] placeholder:text-orange-900/50 focus:outline-none focus:border-[#EA580C]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((v) => !v)}
                        aria-label={showPass ? "Hide passkey" : "Show passkey"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#EA580C] cursor-pointer"
                      >
                        {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleDemoFill}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#EA580C] hover:underline cursor-pointer"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>Auto-Fill Demo Credentials</span>
                  </button>
                  <Link href="/contact" className="text-orange-950/70 hover:text-[#EA580C]">
                    Need Access?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={verifying}
                  className="btn-shine w-full py-3 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition shadow-md cursor-pointer disabled:opacity-70"
                >
                  {verifying ? "Calibrating Optical Phase Lock..." : "Authenticate & Enter Portal →"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
