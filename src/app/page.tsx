"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Microscope,
  Rocket,
  Users,
} from "lucide-react";
import {
  VANDERBILT_INFO,
  GRANT_SCHEMES,
  FOCUS_AREAS,
  BIOPHOTONIC_LABS,
  RECENT_PUBLICATIONS,
  TEAM_MEMBERS,
  COE_EVENTS,
  type TeamMember,
  type CoEEvent,
  type GrantScheme,
} from "@/data/vanderbilt";
import { InteractiveCard } from "@/components/InteractiveCard";
import { Photon3DCanvas } from "@/components/Photon3DCanvas";
import { TeamProfileModal } from "@/components/TeamProfileModal";
import { EventModal } from "@/components/EventModal";
import { GrantModal } from "@/components/GrantModal";
import { PhotonJourneySection } from "@/components/PhotonJourneySection";
import { SpectralWindowSection } from "@/components/SpectralWindowSection";
import { Biophotonics360Section } from "@/components/Biophotonics360Section";
import { FaqSection } from "@/components/FaqSection";
import { BiophotonicDivider } from "@/components/BiophotonicDivider";
import { EventCountdown } from "@/components/EventCountdown";
import { WavelengthRail } from "@/components/WavelengthRail";
import { AnimatedMetricValue } from "@/components/AnimatedMetricValue";
import { useTheme } from "@/components/ThemeProvider";

export default function VanderbiltHomePage() {
  const { theme, colorTheme } = useTheme();
  const isDark = theme === "dark";
  const [activeGrant, setActiveGrant] = useState(0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CoEEvent | null>(null);
  const [selectedGrantModal, setSelectedGrantModal] = useState<GrantScheme | null>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const grant = GRANT_SCHEMES[activeGrant];

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const heroCardY = useTransform(heroScroll, [0, 1], [0, 48]);
  const heroTextY = useTransform(heroScroll, [0, 1], [0, 24]);

  useEffect(() => {
    const canvas = heroCanvasRef.current;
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
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0012,
      vy: (Math.random() - 0.5) * 0.0012,
      r: 2.5 + (i % 3),
    }));

    const accentRgb =
      getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() ||
      "234, 88, 12";

    const draw = () => {
      if (visible) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        nodes.forEach((n, i) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;

          const px = n.x * w;
          const py = n.y * h;

          ctx.beginPath();
          ctx.arc(px, py, n.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${isDark ? 0.65 : 0.95})`;
          ctx.fill();

          const maxDist = 195;
          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot((n.x - m.x) * w, (n.y - m.y) * h);
            if (dist < maxDist) {
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(m.x * w, m.y * h);
              const alpha = (1 - dist / maxDist) * (isDark ? 0.38 : 0.78);
              ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
              ctx.lineWidth = isDark ? 1.25 : 1.9;
              ctx.stroke();
            }
          }
        });
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [isDark, colorTheme]);

  return (
    <div className="bg-[#FFFBF5] text-[#431407]">
      <WavelengthRail />

      {/* 1. Soft Light Orange Institutional Hero with Live Photon Network */}
      <section id="hero" ref={heroSectionRef} className="relative bg-gradient-to-br from-[#FFFBF5] via-[#FFF7ED] to-[#FFEDD5]/65 border-b border-orange-100 overflow-hidden scroll-mt-20">
        <canvas
          ref={heroCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            style={{ y: heroTextY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-orange-300 px-3.5 py-1 text-xs font-semibold text-[#EA580C] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping" />
              <Award className="h-3.5 w-3.5" />
              <span>Translational Biophotonics &amp; MedTech Innovation Network</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#431407]">
              Accelerating <span className="text-orange-kinetic">Optical Science</span> from Lab to Clinic.
            </h1>

            <p className="text-base sm:text-lg text-orange-950/75 max-w-2xl leading-relaxed">
              {VANDERBILT_INFO.tagline}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/grants"
                  className="btn-shine px-6 py-3.5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition inline-flex items-center gap-2 shadow-md hover:shadow-orange-300/60"
                >
                  <span>Explore Grant Schemes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/focus-areas"
                  className="px-6 py-3.5 rounded-xl border border-orange-300 bg-white/80 text-[#C2410C] text-sm font-semibold hover:bg-white transition inline-block"
                >
                  Thematic Focus Areas
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Animated TRL 4 -> 7 Translation Pipeline Card (Scroll-Parallax) */}
          <motion.div
            style={{ y: heroCardY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 bg-white/90 backdrop-blur border border-orange-200 rounded-2xl p-6 space-y-5 shadow-xl"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#EA580C] font-bold">
              <span>TRANSLATION MANDATE</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-pulse" />
                TRL 4 → TRL 7
              </span>
            </div>

            <div className="space-y-3">
              {[
                { step: "TRL 3–4", title: "Lab Proof-of-Concept", desc: "Optical bench validation & phantom testing" },
                { step: "TRL 5", title: "A-Grant Engineering", desc: "Prototype miniaturization, IP filing & safety" },
                { step: "TRL 6–7", title: "T-Grant Clinical Pilot", desc: "Hospital validation & OEM manufacturing" },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + idx * 0.14 }}
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedGrantModal(GRANT_SCHEMES[idx === 2 ? 1 : 0])}
                  className="p-3.5 rounded-xl bg-[#FFF7ED] border border-orange-200 flex items-start gap-3 transition-colors hover:border-[#EA580C] cursor-pointer"
                >
                  <span className="px-2 py-0.5 rounded bg-orange-100 text-[#EA580C] font-mono text-xs font-bold shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <div className="font-semibold text-sm text-[#431407]">{item.title}</div>
                    <div className="text-xs text-orange-950/70 mt-0.5">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Animated Metrics Strip */}
      <section className="bg-white border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-orange-100">
          {VANDERBILT_INFO.metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 text-center transition-colors cursor-default hover:bg-[#FFFBF5]"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#EA580C]">
                <AnimatedMetricValue value={m.value} />
              </div>
              <div className="text-xs font-medium text-orange-950/70 mt-1 uppercase tracking-wider">
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2B. Animated Biophotonics Modality Marquee */}
      <div className="border-b border-orange-200/70 bg-[#FFF7ED] py-2.5 overflow-hidden">
        <div className="marquee-track text-xs font-mono uppercase tracking-widest text-orange-900/75">
          <span className="mx-6">✦ 12 nm MINFLUX NANOSCOPY</span>
          <span className="mx-6 text-[#EA580C] font-bold">✦ SWEPT-SOURCE 1060 nm OCT</span>
          <span className="mx-6">✦ 785 nm FIBER RAMAN ENDOPROBE</span>
          <span className="mx-6 text-[#EA580C] font-bold">✦ QUANTUM SPDC IMAGING</span>
          <span className="mx-6">✦ NIR-II PHOTOACOUSTIC TOMOGRAPHY</span>
          <span className="mx-6">✦ 12 nm MINFLUX NANOSCOPY</span>
          <span className="mx-6 text-[#EA580C] font-bold">✦ SWEPT-SOURCE 1060 nm OCT</span>
          <span className="mx-6">✦ 785 nm FIBER RAMAN ENDOPROBE</span>
          <span className="mx-6 text-[#EA580C] font-bold">✦ QUANTUM SPDC IMAGING</span>
          <span className="mx-6">✦ NIR-II PHOTOACOUSTIC TOMOGRAPHY</span>
        </div>
      </div>

      {/* 2C. Interactive 3D Biophotonics Chamber */}
      <section id="chamber-3d" className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="bg-white rounded-3xl border border-orange-200 shadow-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-mono font-bold text-[#EA580C]">
              <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping" />
              INTERACTIVE 3D SIMULATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#431407]">
              3D Cellular <span className="text-orange-kinetic">Photon Resonance</span>
            </h2>
            <p className="text-sm text-orange-950/75 leading-relaxed">
              Move your cursor over the 3D optical viewport to rotate the volumetric cellular matrix and dual-axis photon orbital rings in real time.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#FFFBF5] border border-orange-200">
                <div className="text-orange-900/60">ROTATION</div>
                <div className="font-bold text-[#EA580C] mt-0.5">3-Axis Perspective</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FFFBF5] border border-orange-200">
                <div className="text-orange-900/60">EXCITATION</div>
                <div className="font-bold text-[#0284C7] mt-0.5">488 / 1064 nm</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-orange-200 bg-gradient-to-br from-[#FFFBF5] via-[#FFF7ED] to-[#FFEDD5]/50 p-3 relative overflow-hidden">
            <Photon3DCanvas />
          </div>
        </motion.div>
      </section>

      {/* 2D. Cinematic Optical Bench — The Journey of a Photon */}
      <div id="photon-journey" className="scroll-mt-20">
        <PhotonJourneySection />
      </div>

      {/* 2E. Spectral Penetration & Wavefront Explorer */}
      <div id="spectral-explorer" className="scroll-mt-20">
        <SpectralWindowSection />
      </div>

      {/* 2F. 360° Interactive 3D Optical & Molecular Models */}
      <div id="models-360" className="scroll-mt-20">
        <Biophotonics360Section />
      </div>

      <BiophotonicDivider />

      {/* 3. Interactive Grant Schemes */}
      <section id="grant-schemes" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
              Funding Instruments
            </span>
            <h2 className="text-3xl font-bold text-[#431407] mt-1">
              Accelerator &amp; Translational <span className="text-[#EA580C]">Grants</span>
            </h2>
          </div>
          <div className="flex gap-2">
            {GRANT_SCHEMES.map((g, idx) => (
              <motion.button
                key={g.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveGrant(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeGrant === idx
                    ? "bg-[#EA580C] text-white shadow-md"
                    : "bg-white border border-orange-200 text-[#431407] hover:border-[#EA580C]"
                }`}
              >
                {g.code} ({g.trlRange})
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={grant.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedGrantModal(grant)}
            className="bg-white rounded-2xl border border-orange-200 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 cursor-pointer hover:border-[#F97316] transition-colors"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#EA580C] text-xs font-mono font-bold border border-orange-200">
                <Rocket className="h-3.5 w-3.5" />
                <span>{grant.code} • {grant.trlRange}</span>
              </div>
              <h3 className="text-2xl font-bold text-[#431407]">{grant.name}</h3>
              <p className="text-sm text-orange-950/75 leading-relaxed">{grant.summary}</p>
              <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FFF7ED] border border-orange-200 hover:border-[#F97316] hover:bg-white hover:shadow-sm transition-all duration-200">
                  <div className="text-orange-900/70">Funding Support</div>
                  <div className="font-bold text-sm text-[#EA580C] mt-0.5">{grant.fundingCap}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFF7ED] border border-orange-200 hover:border-[#F97316] hover:bg-white hover:shadow-sm transition-all duration-200">
                  <div className="text-orange-900/70">Duration</div>
                  <div className="font-bold text-sm text-[#431407] mt-0.5">{grant.duration}</div>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs font-mono text-orange-900/70">
                  <span>Target Translation Maturity</span>
                  <span className="text-[#EA580C] font-bold">{grant.trlRange}</span>
                </div>
                <div className="h-2 rounded-full bg-orange-100 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: activeGrant === 0 ? "68%" : "88%" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#FB923C] to-[#EA580C]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFF7ED] rounded-xl border border-orange-200 overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden bg-black">
                <img
                  src={grant.image}
                  alt={grant.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Support Beyond Capital
                </div>
                {grant.supportPillars.map((p, i) => (
                  <motion.div
                    key={p}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-2.5 text-sm text-[#431407]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </motion.div>
                ))}
                <div className="pt-2">
                  <Link
                    href="/grants"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] hover:underline"
                  >
                    <span>View Full Eligibility &amp; Guidelines</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <BiophotonicDivider />

      {/* 4. Thematic Focus Areas */}
      <section id="focus-areas" className="bg-white py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            className="flex flex-wrap items-end justify-between gap-4 mb-10"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
                Thematic Focus Areas
              </span>
              <h2 className="text-3xl font-bold text-[#431407] mt-1">
                Biophotonics &amp; <span className="text-[#EA580C]">MedTech Pillars</span>
              </h2>
            </div>
            <Link href="/focus-areas" className="text-sm font-semibold text-[#EA580C] hover:underline">
              Explore All 8 Areas →
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <InteractiveCard className="h-full p-6 bg-[#FFFBF5]">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex justify-between items-center text-xs font-mono text-[#EA580C]">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-pulse" />
                          {area.code}
                        </span>
                        <span>{area.wavelength}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#431407] mt-2 group-hover:text-[#EA580C] transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-xs text-orange-950/75 mt-2 leading-relaxed">{area.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-orange-200/70 text-xs font-medium text-[#C2410C]">
                      Impact: {area.clinicalImpact}
                    </div>
                  </div>
                </InteractiveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BiophotonicDivider />

      {/* 4B. Core Optical Laboratories & Recent Biophotonics Literature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            Shared Optical Infrastructure
          </div>
          <h2 className="text-2xl font-bold text-[#431407]">Core Biophotonics Laboratories</h2>
          <div className="space-y-3">
            {BIOPHOTONIC_LABS.map((lab, idx) => (
              <motion.div
                key={lab.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
              >
                <InteractiveCard className="p-4 space-y-1">
                  <div className="flex justify-between text-xs font-mono text-[#EA580C]">
                    <span>{lab.code} • {lab.wavelengths}</span>
                    <span>{lab.resolution}</span>
                  </div>
                  <div className="font-bold text-sm text-[#431407] group-hover:text-[#EA580C] transition-colors">
                    {lab.name}
                  </div>
                  <p className="text-xs text-orange-950/70">{lab.description}</p>
                </InteractiveCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#EA580C]">
            Peer-Reviewed Output
          </div>
          <h2 className="text-2xl font-bold text-[#431407]">Recent Biophotonics Publications</h2>
          <div className="space-y-3">
            {RECENT_PUBLICATIONS.map((pub, idx) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
              >
                <InteractiveCard className="p-4 space-y-1">
                  <div className="flex justify-between text-xs font-mono text-[#EA580C]">
                    <span>{pub.venue}</span>
                    <span>{pub.year}</span>
                  </div>
                  <div className="font-bold text-sm text-[#431407] group-hover:text-[#EA580C] transition-colors">
                    {pub.title}
                  </div>
                  <div className="text-xs text-orange-950/65">{pub.authors} • DOI: {pub.doi}</div>
                </InteractiveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BiophotonicDivider />

      {/* 5. Leadership & Events Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            <Users className="h-4 w-4" />
            <span>Leadership &amp; PIs</span>
          </div>
          <h2 className="text-2xl font-bold text-[#431407]">Governing &amp; Scientific Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ perspective: 1200 }}>
            {TEAM_MEMBERS.map((m, idx) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 24, scale: 0.94, rotateY: 10 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{
                  y: -15,
                  scale: 1.03,
                  rotateY: 5,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
                onClick={() => setSelectedMember(m)}
                className="group rounded-2xl border border-orange-200 bg-white p-4 shadow-sm cursor-pointer transition-colors hover:border-[#F97316] h-full"
              >
                <div className="flex items-center gap-3.5">
                  <motion.div
                    whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
                    className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md group-hover:border-orange-400 transition-all duration-500 shrink-0"
                  >
                    <img
                      src={m.image}
                      alt={m.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </motion.div>
                  <div>
                    <div className="font-bold text-sm text-[#431407] group-hover:text-[#EA580C] transition-colors">
                      {m.name}
                    </div>
                    <div className="text-xs text-[#EA580C] font-medium mt-0.5">{m.role}</div>
                    <div className="text-xs text-orange-950/65 mt-0.5">{m.division}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            <FlaskConical className="h-4 w-4" />
            <span>Workshops &amp; Calls</span>
          </div>
          <h2 className="text-2xl font-bold text-[#431407]">Upcoming Events</h2>
          {COE_EVENTS[0] && (
            <EventCountdown
              date={COE_EVENTS[0].date}
              variant="featured"
              label={`Next: ${COE_EVENTS[0].category}`}
            />
          )}
          <div className="space-y-3">
            {COE_EVENTS.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedEvent(ev)}
                className="cursor-pointer"
              >
                <InteractiveCard className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-orange-200 shrink-0 hidden sm:block">
                      <img src={ev.image} alt={ev.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#EA580C]">
                        <span>{ev.date} • {ev.category}</span>
                        <EventCountdown date={ev.date} variant="compact" />
                      </div>
                      <div className="font-bold text-sm text-[#431407] group-hover:text-[#EA580C] transition-colors mt-1">{ev.title}</div>
                      <div className="text-xs text-orange-950/65 mt-1">{ev.location}</div>
                    </div>
                  </div>
                  <Microscope className="h-5 w-5 text-[#EA580C]/60 shrink-0" />
                </InteractiveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BiophotonicDivider />

      {/* 6. Biophotonics & Translation FAQs */}
      <div id="faq-section" className="scroll-mt-20">
        <FaqSection />
      </div>

      <TeamProfileModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      <GrantModal grant={selectedGrantModal} onClose={() => setSelectedGrantModal(null)} />
    </div>
  );
}
