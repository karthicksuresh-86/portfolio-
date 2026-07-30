"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/testimonials";

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="results"
      className="section bg-[#111111]"
      aria-label="Results and statistics"
    >
      <div className="container-wide" ref={ref}>
        {/* Label */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="label text-white/30">Numbers</span>
          <span className="h-px bg-white/8 flex-1 max-w-16" />
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="border-l border-white/8 pl-6"
            >
              <div
                className="text-[#c8ff00] mb-2"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                {isInView && (
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    isInfinity={stat.isInfinity}
                    duration={2000}
                  />
                )}
              </div>
              <p className="label text-white/40 leading-tight">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Subtext */}
        <motion.p
          className="text-white/30 text-sm mt-12 max-w-md"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Numbers tell part of the story. The quality of thinking, the
          consistency of craft, and the impact on the audience tell the rest.
        </motion.p>
      </div>
    </section>
  );
}
