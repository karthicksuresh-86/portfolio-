"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";

interface CaseStudyLayoutProps {
  project: Project;
}

function GalleryImage({ src, alt, index }: { src: string; alt: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className="overflow-hidden border border-white/8"
    >
      {/* Placeholder — REPLACE with real project images */}
      <div className="aspect-video bg-gradient-to-br from-[#1a1a1a] via-[#111] to-[#0a0a0a] flex items-center justify-center relative">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 50% 50%, rgba(200,255,0,0.5) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <p className="label text-white/20 text-center px-4">
          ← REPLACE: {src}
          <br />
          {alt}
        </p>
      </div>
    </motion.div>
  );
}

export default function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Find prev/next projects
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <article className="min-h-screen bg-[#0a0a0a]">
      {/* Hero header */}
      <div ref={headerRef} className="relative h-[60vh] overflow-hidden bg-[#111]">
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="text-center px-6">
            <p className="label text-[#c8ff00] mb-4">{project.number}</p>
            <h1
              className="text-white mb-4"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(2.5rem, 8vw, 7rem)",
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              {project.title}
            </h1>
            <p className="text-white/50 text-sm md:text-base">{project.subtitle}</p>
          </div>
        </motion.div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" aria-hidden="true" />
      </div>

      {/* Case study content */}
      <div className="container-wide py-20">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-16 label"
        >
          <ArrowLeft size={14} />
          Back to Work
        </Link>

        {/* Meta info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 pb-12 border-b border-white/8">
          {[
            { label: "Client / Brand", value: project.title },
            { label: "Year", value: project.year },
            { label: "Categories", value: project.categories.join(", ") },
            { label: "My Role", value: project.role.slice(0, 2).join(", ") },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="label text-white/30 mb-2">{label}</p>
              <p className="text-white text-sm leading-relaxed">{value}</p>
            </div>
          ))}
        </div>

        {/* Full role list */}
        <div className="mb-20">
          <p className="label text-white/30 mb-4">Full Role</p>
          <div className="flex flex-wrap gap-2">
            {project.role.map((r) => (
              <span key={r} className="glass px-4 py-2 text-white/60 text-sm rounded-full">
                {r}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mb-20">
          <p className="label text-white/30 mb-4">Focus Areas</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#c8ff00]/30 text-[#c8ff00] px-4 py-1.5 text-xs font-medium tracking-wider"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Challenge */}
        <CaseStudySection title="The Challenge" content={project.challenge} delay={0} />

        {/* Strategy */}
        <CaseStudySection title="The Strategy" content={project.strategy} delay={0.1} />

        {/* Creative Direction */}
        <CaseStudySection title="The Creative Direction" content={project.creativeDirection} delay={0.2} />

        {/* Gallery */}
        <div className="mb-20">
          <p className="label text-white/30 mb-8">Visual Gallery</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.gallery.map((src, i) => (
              <GalleryImage
                key={src}
                src={src}
                alt={`${project.title} — Gallery ${i + 1}`}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Execution */}
        <CaseStudySection title="The Execution" content={project.execution} delay={0} />

        {/* Results */}
        <div className="mb-20">
          <p className="label text-white/30 mb-8">The Results</p>
          <ul className="space-y-4">
            {project.results.map((result, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] flex-shrink-0 mt-2" />
                <p className="text-white/70 text-base leading-relaxed">{result}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Project navigation */}
        <div className="hr my-16" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {prevProject ? (
            <Link
              href={`/work/${prevProject.slug}`}
              className="group flex flex-col gap-2 border border-white/8 p-6 hover:border-white/20 transition-colors"
            >
              <span className="flex items-center gap-2 text-white/30 label">
                <ArrowLeft size={12} />
                Previous Project
              </span>
              <span
                className="text-white group-hover:text-[#c8ff00] transition-colors font-bold"
                style={{ fontFamily: "var(--font-syne)", fontSize: "1.25rem", letterSpacing: "-0.02em" }}
              >
                {prevProject.title}
              </span>
              <span className="label text-white/30">{prevProject.categories.join(" / ")}</span>
            </Link>
          ) : (
            <div />
          )}
          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col gap-2 border border-white/8 p-6 hover:border-white/20 transition-colors text-right md:items-end"
            >
              <span className="flex items-center gap-2 text-white/30 label">
                Next Project
                <ArrowRight size={12} />
              </span>
              <span
                className="text-white group-hover:text-[#c8ff00] transition-colors font-bold"
                style={{ fontFamily: "var(--font-syne)", fontSize: "1.25rem", letterSpacing: "-0.02em" }}
              >
                {nextProject.title}
              </span>
              <span className="label text-white/30">{nextProject.categories.join(" / ")}</span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </article>
  );
}

function CaseStudySection({
  title,
  content,
  delay,
}: {
  title: string;
  content: string;
  delay: number;
}) {
  return (
    <motion.div
      className="mb-20 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.7, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      <div>
        <p className="label text-white/30 md:sticky md:top-32">{title}</p>
      </div>
      <p className="text-white/70 text-base md:text-lg leading-relaxed">{content}</p>
    </motion.div>
  );
}
