"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Digital Marketing",
    description:
      "Building digital strategies that connect brands with the right audience and create measurable growth.",
    tags: ["Campaign Strategy", "SEO", "Performance", "Analytics"],
    color: "#c8ff00",
  },
  {
    number: "02",
    title: "Graphic Design",
    description:
      "Creating bold, purposeful visual communication that makes brands memorable.",
    tags: ["Brand Identity", "Posters", "Visual Systems", "Typography"],
    color: "#c8ff00",
  },
  {
    number: "03",
    title: "Social Media Marketing",
    description:
      "Turning social platforms into strategic channels for awareness, engagement, and community.",
    tags: ["Instagram", "LinkedIn", "Content Calendar", "Analytics"],
    color: "#c8ff00",
  },
  {
    number: "04",
    title: "Video Editing",
    description:
      "Transforming ideas into engaging visual stories designed for attention and retention.",
    tags: ["Reels", "Premiere Pro", "After Effects", "Storytelling"],
    color: "#c8ff00",
  },
  {
    number: "05",
    title: "Lead Generation",
    description:
      "Designing targeted digital approaches that attract relevant prospects and create business opportunities.",
    tags: ["Meta Ads", "Funnels", "Targeting", "Conversion"],
    color: "#c8ff00",
  },
  {
    number: "06",
    title: "Creative Strategy",
    description:
      "Combining research, storytelling, design, and marketing thinking to solve communication challenges.",
    tags: ["Positioning", "Messaging", "Ideation", "Brand Voice"],
    color: "#c8ff00",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="section bg-[#0a0a0a]"
      aria-label="Services"
    >
      <div className="container-wide">
        {/* Header */}
        <div ref={ref} className="flex items-end justify-between mb-16 gap-8">
          <div className="overflow-hidden">
            <motion.h2
              className="display-lg text-white"
              initial={{ y: "100%" }}
              animate={isInView ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              What I Do
            </motion.h2>
          </div>
          <motion.p
            className="text-white/40 max-w-xs text-sm leading-relaxed hidden md:block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Six disciplines, one integrated creative vision. Each service
            supports and amplifies the others.
          </motion.p>
        </div>

        {/* Service panels */}
        <div className="divide-y divide-white/8">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <button
                className="w-full text-left py-6 md:py-8 group"
                onClick={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
                aria-expanded={openIndex === i}
                aria-controls={`service-content-${i}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-6 md:gap-10 flex-1 min-w-0">
                    <span className="label text-white/30 w-8 flex-shrink-0">
                      {service.number}
                    </span>
                    <h3
                      className="text-white group-hover:text-[#c8ff00] transition-colors duration-300 truncate"
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontSize: "clamp(1.25rem, 3vw, 2rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ArrowUpRight
                      size={20}
                      className="text-white/30 group-hover:text-[#c8ff00] transition-colors"
                    />
                  </motion.div>
                </div>

                {/* Expandable content */}
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      id={`service-content-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
                        opacity: { duration: 0.3 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pl-14 md:pl-24 pt-4 pb-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <p className="text-white/50 text-sm md:text-base leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2 items-start">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="glass px-3 py-1 text-white/50 text-xs font-medium tracking-wider rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
