import type { ContactSource } from "../types/contact";

const EMAIL = "kontakt@arturhaber.pl";

export const contactData: ContactSource = {
  email: EMAIL,
  links: [
    { id: "email", label: "E-mail", href: `mailto:${EMAIL}`, value: EMAIL },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://pl.linkedin.com/in/artur-haber-8689391a1",
      value: "in/artur-haber",
    },
  ],
  collaboration: {
    pl: [
      {
        title: "Zlecenia",
        description:
          "Realizuję projekty frontendowe: od wdrożenia projektu z Figmy po rozwój istniejących aplikacji w React i Next.js.",
      },
      {
        title: "Praca etatowa",
        description:
          "Jestem otwarty na oferty pracy na stanowisku Frontend Developera.",
      },
      {
        title: "Jak zacząć",
        description:
          "Opisz krótko projekt lub ofertę w formularzu. Odpowiem na podany adres e-mail.",
      },
    ],
    en: [
      {
        title: "Freelance",
        description:
          "I take on frontend projects: from implementing a Figma design to developing existing React and Next.js applications.",
      },
      {
        title: "Full-time",
        description:
          "I am open to job offers for a Frontend Developer position.",
      },
      {
        title: "Getting started",
        description:
          "Briefly describe your project or offer in the form. I will reply to the e-mail address you provide.",
      },
    ],
  },
};
