import type { Dictionary } from './pl'

const en: Dictionary = {
  meta: {
    siteName: 'Artur Haber',
    homeTitle: 'Artur Haber – Frontend Developer',
    homeDescription:
      'Portfolio of Artur Haber, Frontend Developer. React, Next.js, TypeScript, accessible and fast interfaces.',
    contactTitle: 'Contact',
    contactDescription: 'Get in touch with Artur Haber about a freelance project or a job offer.',
  },
  nav: {
    label: 'Main navigation',
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    skipToContent: 'Skip to content',
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  language: {
    label: 'Language',
    switchTo: 'Przełącz na polski',
  },
  hero: {
    since: 'since',
    facts: {
      experience: 'Experience',
      current: 'Currently',
      stack: 'Focus',
      contact: 'Contact',
    },
    contactCta: 'Get in touch',
    cvCta: 'Download CV',
  },
  sections: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Selected projects',
    now: 'What I am doing now',
  },
  experience: {
    present: 'present',
    technologies: 'Technologies',
  },
  projects: {
    more: 'This is just a selection. I have delivered many more and I am happy to talk about them.',
    visit: 'View project',
    technologies: 'Technologies',
  },
  cta: {
    title: 'Have a project or a job offer?',
    text: 'Write a few sentences about what you need.',
    button: 'Go to contact',
  },
  contact: {
    title: 'Contact',
    lead: 'A freelance project, a job offer or a question – write to me and I will reply to your e-mail address.',
    channels: 'Directly',
    collaboration: 'Working together',
    formTitle: 'Contact form',
  },
  form: {
    name: 'Full name',
    email: 'E-mail address',
    message: 'Message',
    honeypot: 'Leave this field empty',
    requiredNote: 'All fields are required.',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Thank you, your message has been sent.',
    successText: 'I will reply to the e-mail address you provided.',
    sendAnother: 'Send another message',
    errorSummary: 'Please correct the highlighted fields.',
    errorGeneric: 'The message could not be sent. Please try again or write to me directly by e-mail.',
    errorUnavailable: 'The form is temporarily unavailable. Please write to me directly by e-mail.',
    violations: {
      required: 'This field is required.',
      too_short: 'The value is too short.',
      too_long: 'The value is too long.',
      invalid_email: 'Enter a valid e-mail address.',
    },
  },
  footer: {
    backToTop: 'Back to top',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to the home page',
  },
}

export default en
