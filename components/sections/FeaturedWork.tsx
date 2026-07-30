"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";

// Placeholder project visual (gradient-based, no image needed)
function ProjectPlaceholder({ index, title }: { index: number; title: string }) {
  const gradients = [
    "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
    "from-[#1a0a0a] via-[#2d1b1b] to-[#0a0a0a]",
    "from-[#0a1a0a] via-[#1a2d1b] to-[#0a0a0a]",
    "from-[#1a1a0a] via-[#2d2d1b] to-[#0a0a0a]",
    "from-[#0a0a1a] via-[#1b1b2d] to-[#0a0a0a]",
  ];
  const gradient = gradients[index % gradients.length];

  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, rgba(200,255,0,0.3) 0%, transparent 60%)",
        }}
      />
      <div className="absolute bottom-4 left-4">
        <p className="label text-white/20 text-[0.55rem]">
          ← REPLACE with {title} project image
        </p>
      </div>
      <span
        className="text-white/5"
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(4rem, 12vw, 10rem)",
          fontWeight: 800,
          letterSpacing: "-0.05em",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function FeaturedWork() {
  const projects = getFeaturedProjects();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      id="work"
      className="section bg-[#0a0a0a]"
      aria-label="Featured Work"
    >
      <div className="container-wide" ref={ref}>
        {/* Header */}
        <div className="flex items-end justify-between mb-16 gap-8">
          <div className="overflow-hidden">
            <motion.h2
              className="display-lg text-white"
              initial={{ y: "100%" }}
              animate={isInView ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              Selected Work
            </motion.h2>
          </div>
          <motion.span
            className="label text-white/30"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4 }}
          >
            {projects.length} Projects
          </motion.span>
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group block"
                aria-label={`View ${project.title} case study`}
              >
                <div className="border border-white/8 overflow-hidden hover:border-white/20 transition-colors duration-500">
                  {/* Image area */}
                  <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
                    <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                      <ProjectPlaceholder index={i} title={project.title} />
                    </div>
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-[#0a0a0a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 bg-[#c8ff00] text-[#0a0a0a] px-6 py-3 font-bold text-xs tracking-widest uppercase"
                        style={{ fontFamily: "var(--font-syne)" }}
                      >
                        View Case Study
                        <ArrowRight size={14} />
                      </motion.div>
                    </div>
                  </div>

                  {/* Info bar */}
                  <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="label text-[#c8ff00] text-[0.6rem]">
                        {project.number}
                      </span>
                      <div>
                        <h3
                          className="text-white font-bold group-hover:text-[#c8ff00] transition-colors"
                          style={{ fontFamily: "var(--font-syne)", letterSpacing: "-0.01em" }}
                        >
                          {project.title}
                        </h3>
                        <p className="label text-white/40 text-[0.6rem] mt-0.5">
                          {project.categories.join(" / ")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="label text-white/30">{project.year}</span>
                      <ArrowRight
                        size={16}
                        className="text-white/20 group-hover:text-[#c8ff00] group-hover:translate-x-1 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
