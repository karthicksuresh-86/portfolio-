"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { socialLinks } from "@/data/config";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      id="contact"
      className="section bg-[#0a0a0a] relative overflow-hidden"
      aria-label="Contact"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(200,255,0,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative z-10" ref={ref}>
        {/* Large CTA text */}
        <div className="mb-12">
          {["Have An Idea?", "Let's Make", "It Real."].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={isInView ? { y: "0%" } : { y: "110%" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.12,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "clamp(3rem, 10vw, 9rem)",
                    fontWeight: 800,
                    lineHeight: 0.9,
                    letterSpacing: "-0.03em",
                    textTransform: "uppercase",
                    color: i === 2 ? "#c8ff00" : "#f0f0f0",
                    display: "block",
                  }}
                >
                  {line}
                </span>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Supporting text */}
        <motion.p
          className="text-white/50 max-w-md text-base md:text-lg leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Whether you need a creative campaign, brand visuals, social media
          strategy, or a digital experience, let&apos;s build something meaningful.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <MagneticButton>
            <a
              href={`mailto:${socialLinks.email}`}
              className="group flex items-center gap-3 bg-[#c8ff00] text-[#0a0a0a] px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white"
              style={{ fontFamily: "var(--font-syne)" }}
              aria-label="Start a project"
            >
              Start a Project
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={`mailto:${socialLinks.email}`}
              className="group flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#c8ff00] hover:text-[#c8ff00]"
              style={{ fontFamily: "var(--font-syne)" }}
              aria-label="Send email"
            >
              <Mail size={14} />
              Email Me
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#c8ff00] hover:text-[#c8ff00]"
              style={{ fontFamily: "var(--font-syne)" }}
              aria-label="LinkedIn profile"
            >
              <ExternalLink size={14} />
              LinkedIn
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#c8ff00] hover:text-[#c8ff00]"
              style={{ fontFamily: "var(--font-syne)" }}
              aria-label="Instagram profile"
            >
              <ExternalLink size={14} />
              Instagram
            </a>
          </MagneticButton>
        </motion.div>

        {/* Magnetic circular button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="flex justify-end"
        >
          <MagneticButton strength={0.5}>
            <a
              href={`mailto:${socialLinks.email}`}
              className="w-36 h-36 md:w-48 md:h-48 rounded-full border-2 border-[#c8ff00] text-[#c8ff00] flex items-center justify-center group transition-all duration-300 hover:bg-[#c8ff00] hover:text-[#0a0a0a] relative overflow-hidden"
              aria-label="Let's create together"
            >
              <div className="absolute inset-0 bg-[#c8ff00] scale-0 group-hover:scale-100 rounded-full transition-transform duration-500 origin-center" />
              <div className="relative z-10 text-center">
                <span
                  className="block font-bold tracking-widest uppercase text-xs md:text-sm"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  Let&apos;s
                  <br />
                  Create
                </span>
                <ArrowRight
                  size={20}
                  className="mx-auto mt-2 transition-transform group-hover:translate-x-1"
                />
              </div>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Email display */}
        <motion.div
          className="mt-12 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <span className="w-8 h-px bg-white/20" />
          <a
            href={`mailto:${socialLinks.email}`}
            className="label text-white/30 hover:text-[#c8ff00] transition-colors"
          >
            {socialLinks.email}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
