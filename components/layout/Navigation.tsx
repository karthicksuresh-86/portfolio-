"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { navLinks, socialLinks, availability } from "@/data/config";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowUpRight } from "lucide-react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection("#" + entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled ? "glass py-4" : "py-6"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-wide flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-white font-bold tracking-[0.15em] text-sm uppercase"
            style={{ fontFamily: "var(--font-syne)" }}
            aria-label="Karthick Suresh - Home"
          >
            Karthick Suresh
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <MagneticButton key={link.href} strength={0.2}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`label transition-colors duration-200 hover:text-[#c8ff00] ${
                    activeSection === link.href
                      ? "text-[#c8ff00]"
                      : "text-white/60"
                  }`}
                  aria-current={activeSection === link.href ? "page" : undefined}
                >
                  {link.label}
                </button>
              </MagneticButton>
            ))}
          </div>

          {/* Status + Hamburger */}
          <div className="flex items-center gap-4">
            {/* Availability status */}
            <div className="hidden lg:flex items-center gap-2 glass px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse" />
              <span className="label text-white/60 text-[0.6rem]">
                {availability}
              </span>
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 w-8 h-8 items-center justify-center group md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-px bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              />
              <span
                className={`block w-4 h-px bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0 translate-x-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-px bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2.5" : ""
                }`}
              />
            </button>

            {/* Desktop hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="hidden md:flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-px bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              />
              <span
                className={`block w-4 h-px bg-white transition-all duration-300 self-end ${
                  menuOpen ? "opacity-0 translate-x-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-px bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2.5" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile / overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-[#0a0a0a] flex flex-col justify-between p-8 md:p-16 overflow-hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <span
                className="text-white font-bold tracking-[0.15em] text-sm uppercase"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                Karthick Suresh
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="label text-white/40 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                CLOSE ×
              </button>
            </div>

            {/* Nav items */}
            <nav aria-label="Mobile navigation">
              <ul className="space-y-2">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{
                      delay: i * 0.08 + 0.2,
                      duration: 0.5,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="group flex items-center gap-4 text-left"
                    >
                      <span className="label text-white/30 w-6">
                        0{i + 1}
                      </span>
                      <span
                        className="text-white group-hover:text-[#c8ff00] transition-colors duration-200"
                        style={{
                          fontFamily: "var(--font-syne)",
                          fontSize: "clamp(2rem, 8vw, 5rem)",
                          fontWeight: 800,
                          lineHeight: 1.1,
                          letterSpacing: "-0.02em",
                          textTransform: "uppercase",
                        }}
                      >
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="text-[#c8ff00] opacity-0 group-hover:opacity-100 transition-opacity"
                        size={24}
                      />
                    </button>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Bottom social */}
            <motion.div
              className="flex items-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              {[
                { label: "Instagram", href: socialLinks.instagram },
                { label: "LinkedIn", href: socialLinks.linkedin },
                { label: "Behance", href: socialLinks.behance },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label text-white/40 hover:text-[#c8ff00] transition-colors"
                >
                  {label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
