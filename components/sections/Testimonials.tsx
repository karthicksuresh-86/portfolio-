"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="section bg-[#0a0a0a]"
      aria-label="Testimonials"
    >
      <div className="container-wide" ref={ref}>
        {/* Header */}
        <div className="flex items-end justify-between mb-16 gap-4">
          <div className="overflow-hidden">
            <motion.h2
              className="display-lg text-white"
              initial={{ y: "100%" }}
              animate={isInView ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              Words
            </motion.h2>
          </div>
          {/* Placeholder notice */}
          <motion.div
            className="glass px-4 py-2 rounded-full border border-[#c8ff00]/30"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="label text-[#c8ff00] text-[0.55rem]">
              ⚠ Placeholder — Replace with real testimonials
            </span>
          </motion.div>
        </div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16"
        >
          {/* Quote */}
          <div className="lg:col-span-2">
            <Quote size={40} className="text-[#c8ff00]/30 mb-6" aria-hidden="true" />
            <motion.blockquote
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-white/70 leading-relaxed mb-8"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                fontStyle: "italic",
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;{testimonial.quote}&rdquo;
            </motion.blockquote>
            <motion.div
              key={`author-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <p className="text-white font-medium" style={{ fontFamily: "var(--font-syne)" }}>
                {testimonial.name}
              </p>
              <p className="label text-white/40">
                {testimonial.role} — {testimonial.company}
              </p>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex flex-col justify-between lg:items-end">
            {/* Counter */}
            <p className="label text-white/30">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </p>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-6 lg:mt-0">
              <button
                onClick={prev}
                className="w-12 h-12 border border-white/15 hover:border-[#c8ff00] hover:text-[#c8ff00] text-white/50 flex items-center justify-center transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-12 h-12 border border-white/15 hover:border-[#c8ff00] hover:text-[#c8ff00] text-white/50 flex items-center justify-center transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Dots */}
            <div className="flex items-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-200 rounded-full ${
                    i === current
                      ? "w-6 h-1.5 bg-[#c8ff00]"
                      : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === current ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
