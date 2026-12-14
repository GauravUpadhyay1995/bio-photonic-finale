"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[70] h-[4px] bg-black/15 pointer-events-none">
      <motion.div
        style={{
          scaleX,
          background: "linear-gradient(90deg, var(--accent-soft), var(--accent), var(--accent-strong))",
        }}
        className="h-full w-full origin-left shadow-sm"
      />
    </div>
  );
}
