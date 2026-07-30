"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowRight, ArrowDown, Sparkles, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import { socialLinks } from "@/data/config";

const roles = [
  "DIGITAL MARKETER",
  "GRAPHIC DESIGNER",
  "SOCIAL MEDIA STRATEGIST",
  "VIDEO EDITOR",
  "CREATIVE STRATEGIST",
  "AI WORKFLOW EXPERT",
];

const highlightedSkills = [
  "Digital Marketing",
  "Graphic Design",
  "Social Media Growth",
  "Video Editing",
  "Lead Generation",
  "Creative Strategy",
  "AI Workflows",
];

// Lightweight canvas particle system
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; life: number; maxLife: number;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const spawnParticle = () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.6 + 0.2),
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      life: 0,
      maxLife: Math.random() * 180 + 90,
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (particles.length < 35 && Math.random() < 0.2) {
        particles.push(spawnParticle());
      }

      particles = particles.filter((p) => p.life < p.maxLife);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        const alpha = (1 - p.life / p.maxLife) * p.opacity;
        ctx.fillStyle = `rgba(200, 255, 0, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      aria-hidden="true"
    />
  );
}

// Spotlight that follows cursor
function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId: number | null = null;
    let mouseX = 0;
    let mouseY = 0;

    const updateSpotlight = () => {
      const el = spotlightRef.current;
      if (el && el.parentElement) {
        const rect = el.parentElement.getBoundingClientRect();
        const x = mouseX - rect.left;
        const y = mouseY - rect.top;
        el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(200, 255, 0, 0.04), transparent 50%)`;
      }
      rafId = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="absolute inset-0 pointer-events-none z-0 will-change-[background]"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToWork = () => {
    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0a]"
      aria-label="Hero section"
    >
      <ParticleCanvas />
      <Spotlight />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative z-10 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Welcome & Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Welcome Badge */}
            <motion.div variants={itemVariants} className="mb-6 flex items-center">
              <div className="inline-flex items-center gap-2.5 glass px-4 py-2 rounded-full border border-[#c8ff00]/40 shadow-[0_0_20px_rgba(200,255,0,0.15)]">
                <Sparkles size={14} className="text-[#c8ff00] animate-spin" style={{ animationDuration: '6s' }} />
                <span className="label text-[#c8ff00] text-xs font-bold tracking-wider">
                  WELCOME TO MY PORTFOLIO — KARTHICK SURESH
                </span>
              </div>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="display-xl text-white mb-0 leading-[0.88]"
            >
              I Make Brands
              <br />
              <span className="text-[#c8ff00]">Impossible</span>
              <br />
              To Ignore.
            </motion.h1>

            {/* Rotating role */}
            <motion.div
              variants={itemVariants}
              className="mt-6 mb-6 h-9 overflow-hidden"
              aria-live="polite"
              aria-atomic="true"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentRole}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="label text-[#c8ff00] font-bold text-sm tracking-widest"
                >
                  ↗ {roles[currentRole]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Highlighted Skills Badges */}
            <motion.div variants={itemVariants} className="mb-8">
              <p className="label text-white/30 text-[0.65rem] mb-3">HIGHLIGHTED EXPERTISE</p>
              <div className="flex flex-wrap gap-2">
                {highlightedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 glass px-3 py-1.5 rounded-md text-white/80 text-xs font-medium border border-white/10 hover:border-[#c8ff00]/40 hover:text-[#c8ff00] transition-colors"
                  >
                    <CheckCircle2 size={12} className="text-[#c8ff00]" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Supporting text */}
            <motion.p
              variants={itemVariants}
              className="text-white/60 max-w-xl text-base leading-relaxed mb-10"
            >
              I combine creative design, digital marketing, storytelling, and
              technology to create brands and digital experiences that connect,
              communicate, and grow.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 items-start"
            >
              <MagneticButton>
                <button
                  onClick={handleScrollToWork}
                  className="group flex items-center gap-3 bg-[#c8ff00] text-[#0a0a0a] px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white"
                  style={{ fontFamily: "var(--font-syne)" }}
                  aria-label="View my work"
                >
                  View My Work
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  onClick={handleScrollToContact}
                  className="group flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:border-[#c8ff00] hover:text-[#c8ff00]"
                  style={{ fontFamily: "var(--font-syne)" }}
                  aria-label="Let's work together"
                >
                  Let&apos;s Work Together
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Animated Anime Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[420px]"
            >
              {/* Outer Glowing Cyber Frame */}
              <div className="relative rounded-2xl p-2 bg-gradient-to-b from-[#c8ff00]/40 via-white/10 to-[#c8ff00]/10 border border-[#c8ff00]/40 shadow-[0_0_50px_rgba(200,255,0,0.15)] group overflow-hidden">
                
                {/* Anime Image Container */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#111]">
                  <Image
                    src="/profile/anime_portrait.png"
                    alt="Karthick Suresh — Animated Creative Portrait"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />

                  {/* Dark gradient vignette */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90"
                    aria-hidden="true"
                  />

                  {/* Interactive Greeting Overlay at bottom of portrait */}
                  <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-xl border border-white/15 backdrop-blur-md">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-ping" />
                      <p className="label text-[#c8ff00] text-[0.65rem] font-bold">WELCOME CLIENTS & RECRUITERS</p>
                    </div>
                    <p
                      className="text-white text-base font-extrabold"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      Karthick Suresh
                    </p>
                    <p className="text-white/60 text-xs mt-0.5">
                      Digital Marketer × Graphic Designer × Creative Strategist
                    </p>
                  </div>
                </div>

                {/* Cyber Corner Brackets */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#c8ff00]" aria-hidden="true" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#c8ff00]" aria-hidden="true" />
              </div>

              {/* Floating Badge 1 - Top Right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-4 glass px-3.5 py-2 rounded-full border border-[#c8ff00]/50 shadow-lg flex items-center gap-2"
              >
                <span className="text-sm">⚡</span>
                <span className="label text-white text-[0.65rem] font-bold">MULTIDISCIPLINARY CREATIVE</span>
              </motion.div>

              {/* Floating Badge 2 - Bottom Left */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 glass px-3.5 py-2 rounded-full border border-white/20 shadow-lg flex items-center gap-2"
              >
                <span className="text-sm">🎯</span>
                <span className="label text-[#c8ff00] text-[0.65rem] font-bold">STRATEGY × DESIGN × TECH</span>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className="label text-white/30 text-[0.6rem] tracking-[0.2em]">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-white/30" />
        </motion.div>
      </motion.div>

      {/* Social links - right side */}
      <motion.div
        className="hidden xl:flex fixed right-8 bottom-1/2 translate-y-1/2 flex-col gap-4 z-20"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <div className="w-px h-16 bg-white/10 mx-auto mb-2" />
        {[
          { label: "IG", href: socialLinks.instagram },
          { label: "LI", href: socialLinks.linkedin },
          { label: "BE", href: socialLinks.behance },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-white/30 hover:text-[#c8ff00] transition-colors text-[0.6rem] writing-mode-vertical"
            aria-label={label}
          >
            {label}
          </a>
        ))}
        <div className="w-px h-16 bg-white/10 mx-auto mt-2" />
      </motion.div>
    </section>
  );
}
