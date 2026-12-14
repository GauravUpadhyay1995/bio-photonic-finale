"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export function BookPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    setIsFlipping(true);
    const t = setTimeout(() => setIsFlipping(false), 600);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div className="relative flex-1" style={{ perspective: 2000 }}>
      {/* Realistic Moving Book Spine & Page-Curl Shadow Overlay during flip */}
      <AnimatePresence>
        {isFlipping && (
          <motion.div
            key={`spine-${pathname}`}
            aria-hidden="true"
            initial={{ opacity: 0.65, scaleX: 1 }}
            animate={{ opacity: 0, scaleX: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: "left center",
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(var(--accent-rgb), 0.14) 22%, transparent 65%)",
            }}
            className="pointer-events-none fixed inset-y-0 left-0 w-1/2 z-40"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{
            rotateY: -68,
            opacity: 0.2,
            scale: 0.97,
            transformPerspective: 2000,
          }}
          animate={{
            rotateY: 0,
            opacity: 1,
            scale: 1,
            transformPerspective: 2000,
          }}
          exit={{
            rotateY: 42,
            opacity: 0,
            scale: 0.97,
            transformPerspective: 2000,
            transition: { duration: 0.26, ease: "easeIn" },
          }}
          transition={{
            duration: 1.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformOrigin: "center",
            backfaceVisibility: "hidden",
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
