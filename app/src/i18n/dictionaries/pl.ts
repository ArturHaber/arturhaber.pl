const pl = {
  meta: {
    siteName: 'Artur Haber',
    homeTitle: 'Artur Haber – Frontend Developer',
    homeDescription:
      'Portfolio Artura Habera, Frontend Developera. React, Next.js, TypeScript, dostępne i wydajne interfejsy.',
    contactTitle: 'Kontakt',
    contactDescription: 'Skontaktuj się z Arturem Haberem w sprawie zlecenia lub oferty pracy.',
  },
  nav: {
    label: 'Nawigacja główna',
    home: 'Strona główna',
    about: 'O mnie',
    skills: 'Umiejętności',
    experience: 'Doświadczenie',
    contact: 'Kontakt',
    menuOpen: 'Otwórz menu',
    menuClose: 'Zamknij menu',
    skipToContent: 'Przejdź do treści',
  },
  theme: {
    toLight: 'Włącz jasny motyw',
    toDark: 'Włącz ciemny motyw',
  },
  accessibility: {
    toggle: 'Ustawienia dostępności',
    title: 'Dostępność',
    fontSize: 'Rozmiar czcionki',
    smaller: 'Zmniejsz czcionkę',
    reset: 'Przywróć domyślny rozmiar czcionki',
    larger: 'Powiększ czcionkę',
    contrast: 'Wysoki kontrast',
  },
  language: {
    label: 'Wersja językowa',
    switchTo: 'Switch to English',
  },
  hero: {
    since: 'od',
    facts: {
      experience: 'Doświadczenie',
      current: 'Obecnie',
      stack: 'Specjalizacja',
      contact: 'Kontakt',
    },
    contactCta: 'Napisz do mnie',
    cvCta: 'Pobierz CV',
    newTab: 'otwiera się w nowej karcie',
    photoAlt: 'Artur Haber – portret',
  },
  sections: {
    about: 'O mnie',
    skills: 'Umiejętności',
    experience: 'Doświadczenie',
    now: 'Czym się teraz zajmuję',
  },
  experience: {
    present: 'obecnie',
    technologies: 'Technologie',
  },
  cta: {
    title: 'Masz projekt albo ofertę pracy?',
    text: 'Napisz kilka zdań o tym, czego potrzebujesz.',
    button: 'Przejdź do kontaktu',
  },
  contact: {
    title: 'Kontakt',
    lead: 'Zlecenie, oferta pracy albo pytanie o projekt – napisz, odpowiem na podany adres e-mail.',
    channels: 'Bezpośrednio',
    formTitle: 'Formularz kontaktowy',
  },
  form: {
    name: 'Imię i nazwisko',
    email: 'Adres e-mail',
    message: 'Wiadomość',
    honeypot: 'Zostaw to pole puste',
    requiredNote: 'Pola oznaczone gwiazdką są wymagane.',
    submit: 'Wyślij wiadomość',
    sending: 'Wysyłanie…',
    successTitle: 'Dziękuję, wiadomość została wysłana.',
    successText: 'Potwierdzenie wysłałem na Twój adres e-mail. Odpowiem na ten sam adres.',
    sendAnother: 'Wyślij kolejną wiadomość',
    errorSummary: 'Popraw zaznaczone pola.',
    errorGeneric: 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz bezpośrednio na adres e-mail.',
    errorUnavailable: 'Formularz jest chwilowo niedostępny. Napisz bezpośrednio na adres e-mail.',
    errorRecaptcha: 'Nie udało się potwierdzić, że wiadomość wysyła człowiek. Odśwież stronę i spróbuj ponownie.',
    recaptcha: {
      text: 'Formularz jest chroniony przez reCAPTCHA. Obowiązują',
      privacy: 'Polityka prywatności',
      and: 'i',
      terms: 'Warunki korzystania',
    },
    violations: {
      required: 'To pole jest wymagane.',
      too_short: 'Wpisana wartość jest zbyt krótka.',
      too_long: 'Wpisana wartość jest zbyt długa.',
      invalid_email: 'Podaj poprawny adres e-mail.',
    },
  },
  footer: {
    backToTop: 'Do góry',
  },
  notFound: {
    title: 'Nie znaleziono strony',
    text: 'Strona, której szukasz, nie istnieje albo została przeniesiona.',
    back: 'Wróć na stronę główną',
  },
}

export type Dictionary = typeof pl

export default pl
