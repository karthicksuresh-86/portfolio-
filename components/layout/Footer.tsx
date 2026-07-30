"use client";

import Link from "next/link";
import { socialLinks, navLinks } from "@/data/config";
import { ExternalLink } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/8 bg-[#0a0a0a]">
      <div className="container-wide py-16 md:py-24">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2
              className="text-white font-extrabold tracking-[-0.02em] mb-3"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
              }}
            >
              Karthick Suresh
            </h2>
            <p className="label text-white/40">
              Digital Marketer × Graphic Designer
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse" />
              <span className="label text-white/40 text-[0.6rem]">
                Available for Selected Projects
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="label text-white/30 mb-4">Navigation</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/60 hover:text-white transition-colors text-sm link-hover"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="label text-white/30 mb-4">Connect</p>
            <div className="flex flex-col gap-3">
              {[
                { label: "Instagram", href: socialLinks.instagram },
                { label: "LinkedIn", href: socialLinks.linkedin },
                { label: "Behance", href: socialLinks.behance },
                { label: "GitHub", href: socialLinks.github },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/60 hover:text-[#c8ff00] transition-colors text-sm group"
                  aria-label={`${label} profile`}
                >
                  <ExternalLink size={12} className="group-hover:text-[#c8ff00] opacity-50" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hr mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="label text-white/30">
            © {currentYear} Karthick Suresh — Designed & Built with curiosity.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${socialLinks.email}`}
              className="label text-white/40 hover:text-white transition-colors"
            >
              {socialLinks.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
