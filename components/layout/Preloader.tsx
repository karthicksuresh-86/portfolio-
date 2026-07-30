"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Check if already visited in this session
    const hasVisited = sessionStorage.getItem("portfolio-visited");
    if (hasVisited) {
      setVisible(false);
      onComplete();
      return;
    }

    // Animate progress from 0 to 100
    const duration = 2200; // ms
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;

    intervalRef.current = setInterval(() => {
      current += 100 / steps;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(intervalRef.current!);

        // Wait a moment at 100% then exit
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("portfolio-visited", "1");
          setTimeout(onComplete, 600);
        }, 400);
      } else {
        setProgress(Math.round(current));
      }
    }, stepDuration);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-[#0a0a0a] flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="mb-16"
          >
            <h1
              className="text-white text-center tracking-[0.3em] text-sm font-light uppercase"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Karthick Suresh
            </h1>
          </motion.div>

          {/* Progress number */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="relative"
          >
            <span
              className="text-[#c8ff00] tabular-nums"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(4rem, 15vw, 10rem)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {String(progress).padStart(2, "0")}
            </span>
            <span
              className="text-[#c8ff00] absolute -top-2 -right-6 text-2xl"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}
            >
              %
            </span>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-[#c8ff00]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />

          {/* Bottom label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 left-6 text-white label"
          >
            Loading portfolio
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
