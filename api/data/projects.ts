import type { ProjectSource } from "../types/project";

// DRAFT: placeholder projects. Replace with real case studies.
export const projectsData: ProjectSource[] = [
  {
    id: "project-1",
    draft: true,
    title: {
      pl: "Serwis instytucji kultury",
      en: "Cultural institution website",
    },
    role: { pl: "Frontend", en: "Frontend" },
    year: null,
    description: {
      pl: "Przykładowy opis: wielojęzyczny serwis renderowany po stronie serwera, z wyszukiwarką, filtrowaniem treści i animacjami przygotowanymi z myślą o dostępności.",
      en: "Sample description: a multilingual, server-rendered website with search, content filtering and accessibility-minded animations.",
    },
    technologies: ["Next.js", "React", "Tailwind CSS", "GSAP"],
    url: null,
  },
  {
    id: "project-2",
    draft: true,
    title: { pl: "Platforma oparta o Symfony", en: "Symfony-based platform" },
    role: { pl: "Frontend", en: "Frontend" },
    year: null,
    description: {
      pl: "Przykładowy opis: warstwa widoków w Twig, modularny SCSS w metodyce BEM i biblioteka komponentów współdzielona między podstronami.",
      en: "Sample description: Twig view layer, modular SCSS following BEM and a component library shared across pages.",
    },
    technologies: ["Twig", "SCSS", "BEM", "JavaScript"],
    url: null,
  },
  {
    id: "project-3",
    draft: true,
    title: {
      pl: "Strona firmowa na WordPressie",
      en: "WordPress company website",
    },
    role: { pl: "Frontend", en: "Frontend" },
    year: null,
    description: {
      pl: "Przykładowy opis: wdrożenie projektu graficznego, optymalizacja Core Web Vitals i podstawy technicznego SEO.",
      en: "Sample description: design implementation, Core Web Vitals optimisation and technical SEO groundwork.",
    },
    technologies: ["WordPress", "PHP", "SCSS"],
    url: null,
  },
];
