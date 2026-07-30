// ============================================================
// SKILLS DATA
// Edit skill names and categories as needed
// ============================================================

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    skills: [
      "Campaign Strategy",
      "Social Media Marketing",
      "Content Strategy",
      "Brand Awareness",
      "Lead Generation",
      "SEO Fundamentals",
    ],
  },
  {
    id: "creative",
    title: "Creative",
    skills: [
      "Graphic Design",
      "Visual Communication",
      "Brand Identity",
      "Poster Design",
      "Social Media Creatives",
      "Video Editing",
    ],
  },
  {
    id: "technology",
    title: "Technology",
    skills: [
      "Web Development",
      "AI-powered Workflows",
      "Data & Analytics",
      "Automation",
      "Creative Technology",
    ],
  },
];

export const tickerItems = [
  "STRATEGY",
  "DESIGN",
  "CONTENT",
  "STORYTELLING",
  "MARKETING",
  "VIDEO",
  "BRANDING",
  "TECHNOLOGY",
  "CREATIVITY",
  "IMPACT",
];

export const tools = [
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe Premiere Pro",
  "After Effects",
  "Canva Pro",
  "Meta Ads Manager",
  "Google Analytics",
  "ChatGPT / Gemini",
  "VS Code",
  "Next.js",
  "React",
];
