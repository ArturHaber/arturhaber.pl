import type { ProfileSource } from "../types/profile";

export const profileData: ProfileSource = {
  fullName: "Artur Haber",
  role: {
    pl: "Frontend Developer",
    en: "Frontend Developer",
  },
  experienceSince: 2021,
  // DRAFT: proposed wording, waiting for approval.
  summary: {
    draft: true,
    pl: "Buduję szybkie, dostępne i dopracowane interfejsy w React i Next.js. Dbam o to, żeby projekt z Figmy działał w przeglądarce tak dobrze, jak wygląda.",
    en: "I build fast, accessible and carefully crafted interfaces with React and Next.js, making sure a Figma design works in the browser as well as it looks.",
  },
  // DRAFT: proposed wording, waiting for approval.
  about: {
    draft: true,
    pl: [
      "Od 2021 roku zajmuję się frontendem: od semantycznego HTML i skalowalnego CSS po aplikacje w React, Next.js i TypeScript.",
      "Lubię pracę na styku designu i kodu. Przekładam projekty na komponenty, które są czytelne dla zespołu, przyjazne dla użytkownika i dobrze oceniane przez wyszukiwarki.",
      "Na co dzień pracuję zarówno przy dużych, wieloletnich projektach, jak i przy mniejszych wdrożeniach, w których liczy się szybkie i rzetelne dowiezienie efektu.",
    ],
    en: [
      "I have been working on the frontend since 2021: from semantic HTML and scalable CSS to applications built with React, Next.js and TypeScript.",
      "I enjoy working where design meets code. I turn designs into components that are readable for the team, friendly for users and well understood by search engines.",
      "Day to day I work on both large, long-running projects and smaller deliveries where shipping a solid result quickly matters most.",
    ],
  },
  currentFocus: {
    company: "OpenForm",
    description: {
      pl: "Pracuję jako Frontend Developer w OpenForm. Tworzę i rozwijam zarówno duże, jak i małe projekty, korzystając na co dzień z React, Next.js, TypeScript i Tailwind CSS.",
      en: "I work as a Frontend Developer at OpenForm, building and maintaining both large and small projects with React, Next.js, TypeScript and Tailwind CSS.",
    },
  },
  availability: {
    pl: "Otwarty na zlecenia i oferty pracy",
    en: "Open to freelance projects and job offers",
  },
  photo: null,
  cv: {
    pl: null,
    en: null,
  },
};
