// ============================================================
// EXPERIENCE / TIMELINE DATA
// Edit with your real experience
// ============================================================

export interface Experience {
  id: string;
  year: string;
  status?: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
  type: "internship" | "founder" | "freelance" | "employment";
}

export const experiences: Experience[] = [
  {
    id: "kwontum",
    year: "2026",
    company: "Kwontum",
    role: "Digital Marketing & Graphic Design Intern",
    duration: "2026",
    description:
      "Worked on digital marketing and creative communication for an EV-focused transportation and charging ecosystem. Led content creation, campaign planning, and brand communication efforts.",
    highlights: [
      "Digital marketing strategy and execution",
      "Graphic design for brand and campaigns",
      "Social media content creation",
      "Campaign planning and management",
      "Brand awareness initiatives",
      "Creative production and asset delivery",
    ],
    type: "internship",
  },
  {
    id: "zenixoft",
    year: "2024",
    status: "Ongoing",
    company: "Zenixoft",
    role: "Founder / Creative & Digital Professional",
    duration: "2024 – Present",
    description:
      "Founded and lead Zenixoft as a multidisciplinary creative and digital agency, delivering integrated solutions across design, marketing, web development, and AI-powered creative workflows.",
    highlights: [
      "Digital marketing strategy and execution",
      "Graphic design and visual communication",
      "Web development and digital experiences",
      "AI-powered creative workflow integration",
      "Creative strategy and brand communication",
      "Client management and project delivery",
    ],
    type: "founder",
  },
];
