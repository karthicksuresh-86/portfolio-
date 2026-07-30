"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { damping: 30, stiffness: 200 });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.set(pct);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [progress]);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[9998] bg-transparent">
      <motion.div
        ref={barRef}
        className="h-full bg-[#c8ff00] origin-left"
        style={{ scaleX: smoothProgress.get() / 100, transformOrigin: "left" }}
      />
      {/* Re-render on motion value change */}
      <motion.div
        className="h-full bg-[#c8ff00] absolute top-0 left-0"
        style={{ width: smoothProgress.get() + "%" }}
      />
    </div>
  );
}
