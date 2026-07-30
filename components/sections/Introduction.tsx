"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const statement = [
  "I Don't Just",
  "Create Content.",
  "I Create Attention,",
  "Build Connections,",
  "And Turn Ideas",
  "Into Experiences.",
];

export default function Introduction() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="introduction"
      className="section bg-[#0a0a0a]"
      aria-label="Introduction"
    >
      <div className="container-wide">
        <div ref={ref} className="max-w-6xl">
          {/* Editorial label */}
          <div className="flex items-center gap-3 mb-12">
            <span className="label text-white/30">About my approach</span>
            <span className="flex-1 h-px bg-white/8 max-w-16" />
          </div>

          {/* Large statement */}
          <div className="mb-16">
            {statement.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={isInView ? { y: "0%" } : { y: "110%" }}
                  transition={{
                    duration: 0.8,
                    ease: [0.76, 0, 0.24, 1],
                    delay: i * 0.1,
                  }}
                >
                  <span
                    className={`block ${
                      i < 2 ? "text-white/30" : "text-white"
                    }`}
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: "clamp(2rem, 5.5vw, 5rem)",
                      fontWeight: 800,
                      lineHeight: 1.0,
                      letterSpacing: "-0.025em",
                      textTransform: "uppercase",
                    }}
                  >
                    {i === 2 ? (
                      <>
                        I Create{" "}
                        <span className="text-[#c8ff00]">Attention,</span>
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16"
          >
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              I'm a multidisciplinary digital professional who operates at the
              intersection of creativity and strategy. I combine design thinking,
              digital marketing, content strategy, and emerging technology to
              solve communication challenges.
            </p>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              My work spans brand identity, social media strategy, graphic
              design, video editing, web development, and AI-powered creative
              workflows — always in service of one goal: making ideas matter.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
