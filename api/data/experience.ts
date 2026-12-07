import type { ExperienceSource } from "../types/experience";

// DRAFT: placeholder entries. Replace dates and descriptions with the data from LinkedIn.
export const experienceData: ExperienceSource[] = [
  {
    id: "openform",
    draft: true,
    company: "OpenForm",
    role: { pl: "Frontend Developer", en: "Frontend Developer" },
    startDate: "2021-01",
    endDate: null,
    description: {
      pl: "Przykładowy opis: implementacja interfejsów w Next.js i React na podstawie projektów z Figmy, rozwój komponentów, dbałość o dostępność i wydajność.",
      en: "Sample description: building Next.js and React interfaces from Figma designs, developing components, taking care of accessibility and performance.",
    },
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Twig"],
  },
  {
    id: "previous",
    draft: true,
    company: "Nazwa firmy",
    role: { pl: "Stanowisko", en: "Position" },
    startDate: "2021-01",
    endDate: "2021-12",
    description: {
      pl: "Przykładowy opis wcześniejszego stanowiska: zakres obowiązków, projekty i najważniejsze osiągnięcia.",
      en: "Sample description of a previous position: responsibilities, projects and key achievements.",
    },
    technologies: ["HTML", "SCSS", "JavaScript"],
  },
];
