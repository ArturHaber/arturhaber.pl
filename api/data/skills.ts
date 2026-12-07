import type { SkillGroupSource } from "../types/skill";

export const skillsData: SkillGroupSource[] = [
  {
    id: "daily",
    title: { pl: "Na co dzień", en: "Daily stack" },
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "SCSS",
      "Tailwind CSS",
      "BEM",
    ],
  },
  {
    id: "craft",
    title: { pl: "Warsztat", en: "Craft" },
    items: [
      "Responsive / Mobile First",
      "WCAG",
      "SEO",
      "Core Web Vitals",
      "GSAP",
      "Design systems",
      "Storybook",
      "Figma",
    ],
  },
  {
    id: "tooling",
    title: { pl: "Narzędzia", en: "Tooling" },
    items: [
      "Git",
      "npm",
      "Vite",
      "Webpack",
      "ESLint",
      "Prettier",
      "Docker",
      "Linux",
    ],
  },
  {
    id: "backend",
    title: { pl: "Okolice backendu", en: "Around the backend" },
    items: ["REST API", "Twig / Symfony", "WordPress", "PHP"],
  },
  {
    id: "ai",
    title: { pl: "Praca z AI", en: "Working with AI" },
    items: ["Claude", "Codex", "GitHub Copilot"],
  },
];
