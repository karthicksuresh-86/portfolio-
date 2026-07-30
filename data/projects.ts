// ============================================================
// PROJECTS DATA
// Replace image paths and descriptions with your actual work.
// All image paths point to /public/projects/
// ============================================================

export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  categories: string[];
  year: string;
  coverImage: string; // ← REPLACE: put your image at /public/projects/{slug}/cover.jpg
  description: string;
  role: string[];
  challenge: string;
  strategy: string;
  creativeDirection: string;
  execution: string;
  results: string[];
  gallery: string[]; // ← REPLACE: put images at /public/projects/{slug}/gallery-{n}.jpg
  tags: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "kwontum",
    number: "01",
    title: "Kwontum",
    subtitle: "Digital Marketing × Graphic Design × Social Media",
    categories: ["Digital Marketing", "Graphic Design", "Social Media"],
    year: "2026",
    coverImage: "/projects/kwontum/cover.jpg", // ← REPLACE with actual project image
    description:
      "Digital marketing and creative communication for an EV-focused transportation and charging ecosystem. Built brand awareness through strategic content and consistent visual communication.",
    role: [
      "Digital Marketing",
      "Graphic Design",
      "Social Media Content",
      "Campaign Planning",
      "Brand Communication",
    ],
    challenge:
      "Establish a compelling digital presence for an emerging EV brand in a competitive market, creating consistent visual communication that resonates with a tech-savvy, environmentally conscious audience.",
    strategy:
      "Developed a cohesive content strategy combining educational content about EV technology with visually striking brand creatives. Focused on building brand awareness through consistent, purposeful storytelling across digital platforms.",
    creativeDirection:
      "Clean, futuristic visual language reflecting the EV industry's innovation. Bold typography, electric color accents, and dynamic compositions that communicate speed, sustainability, and forward thinking.",
    execution:
      "Created a comprehensive suite of social media content including posters, campaign creatives, vehicle visuals, and brand communication assets. Maintained strict visual consistency across all touchpoints.",
    results: [
      "Established consistent brand visual identity across all digital channels",
      "Developed a scalable content creation system for ongoing campaigns",
      "Built a recognizable visual language for the EV brand",
      "Created campaign-ready assets across multiple content categories",
      "Delivered consistent social media presence throughout the internship",
    ],
    gallery: [
      "/projects/kwontum/gallery-1.jpg", // ← REPLACE: Social media posters
      "/projects/kwontum/gallery-2.jpg", // ← REPLACE: EV creatives
      "/projects/kwontum/gallery-3.jpg", // ← REPLACE: Campaign designs
      "/projects/kwontum/gallery-4.jpg", // ← REPLACE: Vehicle creatives
      "/projects/kwontum/gallery-5.jpg", // ← REPLACE: Brand communication
      "/projects/kwontum/gallery-6.jpg", // ← REPLACE: Video thumbnails
    ],
    tags: [
      "Brand Awareness",
      "Social Media",
      "Graphic Design",
      "Campaign Planning",
      "Content Creation",
      "EV Communication",
    ],
    featured: true,
  },
  {
    slug: "zenixoft",
    number: "02",
    title: "Zenixoft",
    subtitle: "Creative Technology × Digital Strategy",
    categories: ["Digital Marketing", "Web Development", "Creative Strategy"],
    year: "2024–Present",
    coverImage: "/projects/zenixoft/cover.jpg", // ← REPLACE with actual project image
    description:
      "Founded and lead Zenixoft as a creative and digital professional, delivering end-to-end digital solutions integrating marketing, design, web development, and AI-powered workflows.",
    role: [
      "Founder",
      "Digital Marketing",
      "Graphic Design",
      "Web Development",
      "AI-powered Workflows",
      "Creative Technology",
    ],
    challenge:
      "Build a full-service creative and digital agency from the ground up, establishing processes, visual identity, and service offerings that compete with established studios.",
    strategy:
      "Positioned Zenixoft at the intersection of creativity and technology, leveraging AI-powered workflows to deliver high-quality work efficiently. Built service offerings spanning marketing, design, and development.",
    creativeDirection:
      "Modern, tech-forward visual identity reflecting the agency's hybrid creative-technology positioning. Professional yet approachable aesthetic.",
    execution:
      "Developed complete brand identity, service frameworks, and digital presence. Integrated AI tools into creative workflows for enhanced productivity and quality.",
    results: [
      "Successfully established a multidisciplinary creative agency",
      "Integrated AI-powered workflows across design and content creation",
      "Built comprehensive service offerings across creative and digital disciplines",
      "Developed repeatable systems for client project delivery",
    ],
    gallery: [
      "/projects/zenixoft/gallery-1.jpg", // ← REPLACE: Brand identity
      "/projects/zenixoft/gallery-2.jpg", // ← REPLACE: Web projects
      "/projects/zenixoft/gallery-3.jpg", // ← REPLACE: Digital marketing work
      "/projects/zenixoft/gallery-4.jpg", // ← REPLACE: Design projects
    ],
    tags: [
      "Digital Marketing",
      "Graphic Design",
      "Web Development",
      "AI Workflows",
      "Creative Technology",
    ],
    featured: true,
  },
  {
    slug: "ev-brand-campaign",
    number: "03",
    title: "EV Brand Campaign",
    subtitle: "Campaign Strategy × Visual Communication",
    categories: ["Campaign Strategy", "Visual Communication", "Graphic Design"],
    year: "2026",
    coverImage: "/projects/ev-campaign/cover.jpg", // ← REPLACE
    description:
      "Strategic campaign development and visual communication for EV brand marketing, focusing on awareness and audience engagement through compelling creative assets.",
    role: ["Campaign Strategy", "Visual Communication", "Graphic Design"],
    challenge:
      "Create campaign visuals that communicate the benefits of electric vehicles in a compelling, accessible way to a broad audience.",
    strategy:
      "Developed audience-first campaign strategy with visuals designed to educate and inspire, breaking down EV benefits into memorable, shareable content.",
    creativeDirection:
      "Dynamic, high-contrast visuals with strong typographic hierarchy. Clean layouts that prioritize message clarity while maintaining visual impact.",
    execution:
      "Produced full campaign asset suite including hero visuals, social media content, and promotional materials aligned with campaign messaging.",
    results: [
      "Delivered cohesive campaign visual system",
      "Created shareable, platform-optimized content",
      "Maintained message consistency across all campaign touchpoints",
    ],
    gallery: [
      "/projects/ev-campaign/gallery-1.jpg", // ← REPLACE
      "/projects/ev-campaign/gallery-2.jpg", // ← REPLACE
      "/projects/ev-campaign/gallery-3.jpg", // ← REPLACE
    ],
    tags: ["Campaign Strategy", "Visual Communication", "EV", "Brand"],
    featured: true,
  },
  {
    slug: "social-media-campaigns",
    number: "04",
    title: "Social Media Campaigns",
    subtitle: "Content Strategy × Design × Marketing",
    categories: ["Social Media", "Content Strategy", "Design"],
    year: "2025–2026",
    coverImage: "/projects/social-campaigns/cover.jpg", // ← REPLACE
    description:
      "Multi-platform social media campaigns combining strategic content planning with distinctive visual design to drive engagement and brand awareness.",
    role: ["Content Strategy", "Graphic Design", "Social Media Marketing"],
    challenge:
      "Develop social media content that breaks through the noise, maintains brand consistency, and drives meaningful engagement across platforms.",
    strategy:
      "Platform-native content strategy tailored to each channel's audience behavior, combined with a consistent visual identity system for brand recognition.",
    creativeDirection:
      "Bold, scroll-stopping visuals with strong visual hierarchy. Platform-specific adaptations maintaining core brand elements.",
    execution:
      "Created comprehensive content calendars, visual templates, and campaign assets across Instagram, LinkedIn, and other platforms.",
    results: [
      "Built consistent visual brand presence across platforms",
      "Developed scalable content template systems",
      "Established strong content calendar workflows",
    ],
    gallery: [
      "/projects/social-campaigns/gallery-1.jpg", // ← REPLACE
      "/projects/social-campaigns/gallery-2.jpg", // ← REPLACE
      "/projects/social-campaigns/gallery-3.jpg", // ← REPLACE
      "/projects/social-campaigns/gallery-4.jpg", // ← REPLACE
    ],
    tags: ["Social Media", "Content Strategy", "Instagram", "LinkedIn"],
    featured: true,
  },
  {
    slug: "creative-design-projects",
    number: "05",
    title: "Creative Design Projects",
    subtitle: "Graphic Design × Visual Experiments",
    categories: ["Graphic Design", "Visual Design", "Brand Identity"],
    year: "2024–2026",
    coverImage: "/projects/creative-design/cover.jpg", // ← REPLACE
    description:
      "A collection of graphic design explorations spanning brand identity, poster design, typography experiments, and visual communication projects.",
    role: ["Graphic Design", "Visual Communication", "Brand Identity"],
    challenge:
      "Push creative boundaries while solving real communication problems through thoughtful, purposeful design.",
    strategy:
      "Approach each project as a unique problem-solving opportunity, combining strong conceptual thinking with technical execution craft.",
    creativeDirection:
      "Diverse visual explorations unified by a commitment to purposeful, well-crafted design. Strong typographic foundation with bold visual experimentation.",
    execution:
      "Developed diverse range of design projects from concept through final production, maintaining high craft standards throughout.",
    results: [
      "Built diverse design portfolio spanning multiple disciplines",
      "Demonstrated range across brand, print, and digital design",
      "Established personal design language and aesthetic sensibility",
    ],
    gallery: [
      "/projects/creative-design/gallery-1.jpg", // ← REPLACE
      "/projects/creative-design/gallery-2.jpg", // ← REPLACE
      "/projects/creative-design/gallery-3.jpg", // ← REPLACE
      "/projects/creative-design/gallery-4.jpg", // ← REPLACE
      "/projects/creative-design/gallery-5.jpg", // ← REPLACE
    ],
    tags: ["Graphic Design", "Brand Identity", "Typography", "Visual Design"],
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
