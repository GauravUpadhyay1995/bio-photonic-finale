"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(targetDateStr: string): TimeLeft {
  const target = new Date(`${targetDateStr} 09:00:00`).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

function AnimatedDigit({ value, className = "" }: { value: string; className?: string }) {
  return (
    <div className="relative inline-flex justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: -12, opacity: 0, scale: 0.88 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 12, opacity: 0, scale: 0.88 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className={`inline-block ${className}`}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

interface EventCountdownProps {
  date: string;
  variant?: "compact" | "featured";
  label?: string;
}

export function EventCountdown({
  date,
  variant = "compact",
  label,
}: EventCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(date));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(date));
    }, 1000);
    return () => clearInterval(timer);
  }, [date]);

  const pad = (n: number) => String(n).padStart(2, "0");

  if (!timeLeft) {
    return variant === "compact" ? (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-[10px] font-mono text-[#EA580C]">
        <Clock className="h-3 w-3" />
        <span>--d : --h : --m : --s</span>
      </span>
    ) : null;
  }

  if (timeLeft.expired) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono font-semibold text-emerald-700">
        Event Live / Concluded
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-[10px] font-mono font-bold text-[#EA580C]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-ping" />
        <span className="inline-flex items-center gap-0.5">
          <span>{pad(timeLeft.days)}d:</span>
          <span>{pad(timeLeft.hours)}h:</span>
          <span>{pad(timeLeft.minutes)}m:</span>
          <AnimatedDigit value={`${pad(timeLeft.seconds)}s`} />
        </span>
      </span>
    );
  }

  const units = [
    { value: timeLeft.days, unit: "Days" },
    { value: timeLeft.hours, unit: "Hours" },
    { value: timeLeft.minutes, unit: "Mins" },
    { value: timeLeft.seconds, unit: "Secs", isSeconds: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-orange-200 bg-white p-4 shadow-sm space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 font-bold text-[#EA580C] uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping" />
          <span>{label || "Next Upcoming Event Countdown"}</span>
        </span>
        <span className="text-orange-950/70 font-semibold">{date}</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {units.map((u) => (
          <motion.div
            key={u.unit}
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ duration: 0.2 }}
            className={`relative overflow-hidden rounded-xl border py-2.5 px-1 text-center ${
              u.isSeconds
                ? "border-[#EA580C]/60 bg-[#FFF7ED]"
                : "border-orange-200 bg-[#FFFBF5]"
            }`}
          >
            <AnimatedDigit
              value={pad(u.value)}
              className="text-lg sm:text-xl font-extrabold font-mono text-[#EA580C] leading-none"
            />
            <div className="text-[10px] font-mono uppercase tracking-wider text-orange-950/70 mt-1">
              {u.unit}
            </div>
            {u.isSeconds && (
              <motion.div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
                style={{ backgroundColor: "var(--accent)" }}
                animate={{ scaleX: (60 - timeLeft.seconds) / 60 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
