// ============================================================
// SITE CONFIGURATION
// Replace all values marked with ← REPLACE with your actual data
// ============================================================

export const siteConfig = {
  name: "Karthick Suresh",
  title: "Karthick Suresh — Digital Marketer & Graphic Designer",
  description:
    "Karthick Suresh is a multidisciplinary digital professional specializing in digital marketing, graphic design, social media marketing, video editing, lead generation, and creative strategy.",
  tagline: "Digital Marketer × Graphic Designer",
  url: "https://karthicksuresh.com", // ← REPLACE with your domain
  openGraph: {
    image: "/og-image.jpg", // ← REPLACE with your OG image
  },
} as const;

export const socialLinks = {
  instagram: "https://instagram.com/YOUR_HANDLE", // ← REPLACE
  linkedin: "https://linkedin.com/in/YOUR_HANDLE", // ← REPLACE
  behance: "https://behance.net/YOUR_HANDLE", // ← REPLACE
  github: "https://github.com/YOUR_HANDLE", // ← REPLACE
  email: "hello@karthicksuresh.com", // ← REPLACE with your real email
} as const;

export const availability = "Available for Selected Projects";

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
