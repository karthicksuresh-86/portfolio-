"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const philosophy = [
  "Understand the problem.",
  "Find the story.",
  "Build the visual.",
  "Create the strategy.",
  "Measure the impact.",
];

import Image from "next/image";

// Portrait component with animated anime photo
function Portrait() {
  return (
    <div
      className="relative w-full aspect-[3/4] overflow-hidden border border-[#c8ff00]/30 rounded-xl group"
      aria-label="Karthick Suresh Portrait"
    >
      <Image
        src="/profile/anime_portrait.png"
        alt="Karthick Suresh — Animated Portrait"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        priority
      />

      {/* Subtle glow overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80"
        aria-hidden="true"
      />

      {/* Floating badge */}
      <div className="absolute bottom-4 left-4 right-4 glass p-3 rounded-lg flex items-center justify-between border border-white/10">
        <div>
          <p className="text-white text-xs font-bold" style={{ fontFamily: "var(--font-syne)" }}>
            KARTHICK SURESH
          </p>
          <p className="label text-[#c8ff00] text-[0.6rem]">Digital Creative Professional</p>
        </div>
        <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
      </div>

      {/* Accent corner */}
      <div
        className="absolute top-0 right-0 w-8 h-8 bg-[#c8ff00] opacity-80"
        style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="section bg-[#0a0a0a]"
      aria-label="About Karthick Suresh"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left: Text */}
          <div>
            {/* Label */}
            <motion.div
              className="flex items-center gap-3 mb-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="label text-[#c8ff00]">About</span>
              <span className="flex-1 h-px bg-[#c8ff00]/30 max-w-8" />
            </motion.div>

            {/* Headline */}
            <div className="mb-10">
              {["I Am a Creative", "Who Thinks", "Like a Marketer."].map(
                (line, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={isInView ? { y: "0%" } : { y: "110%" }}
                      transition={{
                        duration: 0.7,
                        delay: i * 0.12,
                        ease: [0.76, 0, 0.24, 1],
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-syne)",
                          fontSize: "clamp(2rem, 5vw, 4rem)",
                          fontWeight: 800,
                          lineHeight: 1.0,
                          letterSpacing: "-0.025em",
                          textTransform: "uppercase",
                          color: i === 2 ? "#c8ff00" : "#f0f0f0",
                          display: "block",
                        }}
                      >
                        {line}
                      </span>
                    </motion.div>
                  </div>
                )
              )}
            </div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="space-y-4 mb-10"
            >
              <p className="text-white/60 text-base leading-relaxed">
                I'm a multidisciplinary digital professional combining creative
                design, digital marketing, content strategy, storytelling, and
                emerging technology. Based in India, working globally.
              </p>
              <p className="text-white/60 text-base leading-relaxed">
                My work lives at the intersection of art and commerce — where
                beautiful things need to work hard, and strategy needs to feel
                human.
              </p>
            </motion.div>

            {/* Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <p className="label text-white/30 mb-4">My approach</p>
              <ul className="space-y-2">
                {philosophy.map((step, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                    }
                    transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                    className="flex items-center gap-4"
                  >
                    <span className="label text-[#c8ff00] text-[0.6rem] w-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-white/70 text-sm">{step}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right: Portrait with parallax */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            className="lg:sticky lg:top-32"
          >
            <motion.div style={{ y: portraitY }}>
              <Portrait />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
