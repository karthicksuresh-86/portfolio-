"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories, tickerItems } from "@/data/skills";

function Ticker() {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div
      className="overflow-hidden border-y border-white/8 py-4 my-16"
      aria-hidden="true"
    >
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 pr-8"
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(0.875rem, 2vw, 1.25rem)",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: i % 2 === 0 ? "rgba(255,255,255,0.6)" : "#c8ff00",
            }}
          >
            {item}
            <span className="text-white/20">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      id="skills"
      className="section bg-[#0a0a0a]"
      aria-label="Skills and expertise"
    >
      <div className="container-wide">
        {/* Header */}
        <div ref={ref} className="overflow-hidden mb-4">
          <motion.h2
            className="display-lg text-white"
            initial={{ y: "100%" }}
            animate={isInView ? { y: "0%" } : { y: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            My Creative Arsenal
          </motion.h2>
        </div>

        <motion.p
          className="text-white/40 max-w-lg text-sm leading-relaxed mb-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          A multidisciplinary toolkit built across design, marketing, and technology.
        </motion.p>
      </div>

      {/* Ticker */}
      <Ticker />

      {/* Skill categories */}
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.7,
                delay: 0.5 + catIdx * 0.15,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              {/* Category title */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#c8ff00] label text-[0.6rem]">
                  0{catIdx + 1}
                </span>
                <h3
                  className="text-white font-bold"
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "1rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  {category.title}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="space-y-3">
                {category.skills.map((skill, skillIdx) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.7 + catIdx * 0.15 + skillIdx * 0.06,
                    }}
                    className="flex items-center gap-3 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#c8ff00] transition-colors flex-shrink-0" />
                    <span className="text-white/60 text-sm group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
