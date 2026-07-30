"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/data/experience";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      id="experience"
      className="section bg-[#0a0a0a]"
      aria-label="Experience timeline"
    >
      <div className="container-wide">
        {/* Header */}
        <div ref={ref} className="overflow-hidden mb-20">
          <motion.h2
            className="display-lg text-white"
            initial={{ y: "100%" }}
            animate={isInView ? { y: "0%" } : { y: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            Experience
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-[7.5rem] md:left-[12rem] top-0 bottom-0 w-px bg-white/8"
            initial={{ scaleY: 0, originY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{
                  duration: 0.7,
                  delay: 0.5 + i * 0.2,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[12rem_1fr] gap-8 md:gap-12"
              >
                {/* Year / left side */}
                <div className="text-right pr-8 md:pr-12 pt-1">
                  <span
                    className="block text-[#c8ff00] font-bold"
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: "clamp(1rem, 2vw, 1.25rem)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {exp.year}
                  </span>
                  {exp.status && (
                    <span className="label text-white/30 text-[0.55rem] mt-1 block">
                      {exp.status}
                    </span>
                  )}
                </div>

                {/* Content / right side */}
                <div className="relative pl-8 md:pl-12">
                  {/* Dot */}
                  <div
                    className="absolute left-0 top-2 w-2 h-2 rounded-full bg-[#c8ff00] -translate-x-[calc(50%+0.5px)]"
                    aria-hidden="true"
                  />

                  {/* Badge */}
                  <span
                    className="inline-block glass px-3 py-1 rounded-full label text-[#c8ff00] text-[0.6rem] mb-4"
                    style={{ textTransform: "capitalize" }}
                  >
                    {exp.type}
                  </span>

                  <h3
                    className="text-white font-bold mb-1"
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {exp.company}
                  </h3>
                  <p className="text-[#c8ff00] text-sm font-medium mb-1">
                    {exp.role}
                  </p>
                  <p className="label text-white/30 mb-4">{exp.duration}</p>
                  <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xl">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={
                          isInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -10 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: 0.8 + i * 0.2 + j * 0.05,
                        }}
                        className="flex items-center gap-3"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#c8ff00]/50 flex-shrink-0" />
                        <span className="text-white/50 text-sm">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
