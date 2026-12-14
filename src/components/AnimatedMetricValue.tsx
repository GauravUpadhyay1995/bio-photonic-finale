"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedMetricValueProps {
  value: string;
}

export function AnimatedMetricValue({ value }: AnimatedMetricValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const runCount = () => {
      cancelAnimationFrame(raf);
      const duration = 1150;
      const start = performance.now();

      // Match all integer groups (e.g. "12", "405", "1310", "08", "240")
      const matches = [...value.matchAll(/\d+/g)];
      if (matches.length === 0) {
        setDisplay(value);
        return;
      }

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        // Smooth easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);

        let result = "";
        let lastIdx = 0;
        for (const m of matches) {
          const idx = m.index ?? 0;
          const raw = m[0];
          const target = Number(raw);
          const current = Math.round(target * eased);
          const formatted =
            raw.length > 1 && raw.startsWith("0")
              ? String(current).padStart(raw.length, "0")
              : String(current);
          result += value.slice(lastIdx, idx) + formatted;
          lastIdx = idx + raw.length;
        }
        result += value.slice(lastIdx);
        setDisplay(result);

        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCount();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
