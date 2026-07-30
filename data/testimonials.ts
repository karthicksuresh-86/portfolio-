// ============================================================
// TESTIMONIALS DATA
// ⚠ PLACEHOLDER — Replace with real testimonials before launch
// These are clearly marked as placeholders and are NOT real quotes
// ============================================================

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  isPlaceholder: boolean; // Set to false when using real testimonials
  avatar?: string; // ← REPLACE: /public/testimonials/{name}.jpg
}

// ⚠ ALL TESTIMONIALS BELOW ARE PLACEHOLDERS — REPLACE BEFORE LAUNCH
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Karthick Suresh", // ← REPLACE if needed
    role: "Designation", // ← REPLACE
    company: "Company Name", // ← REPLACE
    quote:
      "Add your real testimonial here. Ask your clients for a genuine review of your work and the results you delivered.", // ← REPLACE
    isPlaceholder: true,
    avatar: "/testimonials/client-1.jpg", // ← REPLACE
  },
  {
    id: "2",
    name: "Client Name", // ← REPLACE
    role: "Designation", // ← REPLACE
    company: "Company Name", // ← REPLACE
    quote:
      "Add your real testimonial here. A specific outcome or result makes testimonials more credible and impactful.", // ← REPLACE
    isPlaceholder: true,
    avatar: "/testimonials/client-2.jpg", // ← REPLACE
  },
  {
    id: "3",
    name: "Client Name", // ← REPLACE
    role: "Designation", // ← REPLACE
    company: "Company Name", // ← REPLACE
    quote:
      "Add your real testimonial here. Focus on the experience of working together and the value you provided.", // ← REPLACE
    isPlaceholder: true,
    avatar: "/testimonials/client-3.jpg", // ← REPLACE
  },
];

export const stats = [
  { value: 20, suffix: "+", label: "Campaign Days" },
  { value: 50, suffix: "+", label: "Creative Assets" },
  { value: 5, prefix: "0", suffix: "+", label: "Creative Disciplines" },
  { value: 10, suffix: "+", label: "Project Types" },
  { value: 0, suffix: "∞", label: "Ideas", isInfinity: true },
];
