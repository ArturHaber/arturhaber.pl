import type { Dictionary } from './pl'

const en: Dictionary = {
  meta: {
    siteName: 'Artur Haber',
    homeTitle: 'Artur Haber – Frontend Developer',
    homeDescription: 'Artur Haber – Frontend Developer. React, Next.js, TypeScript, accessible and fast interfaces.',
    contactTitle: 'Contact',
    contactDescription: 'Get in touch with Artur Haber about a freelance project or a job offer.',
  },
  nav: {
    label: 'Main navigation',
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skipToContent: 'Skip to content',
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  accessibility: {
    toggle: 'Accessibility settings',
    title: 'Accessibility',
    fontSize: 'Font size',
    smaller: 'Decrease font size',
    reset: 'Reset font size',
    larger: 'Increase font size',
    contrast: 'High contrast',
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
    newTab: 'opens in a new tab',
    photoAlt: 'Artur Haber – portrait',
  },
  sections: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    now: 'What I am doing now',
  },
  experience: {
    present: 'present',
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
    formTitle: 'Contact form',
  },
  form: {
    name: 'Full name',
    email: 'E-mail address',
    message: 'Message',
    honeypot: 'Leave this field empty',
    requiredNote: 'Fields marked with an asterisk are required.',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Thank you, your message has been sent.',
    successText: 'I sent a confirmation to your e-mail address and will reply to the same address.',
    sendAnother: 'Send another message',
    errorSummary: 'Please correct the highlighted fields.',
    errorGeneric: 'The message could not be sent. Please try again or write to me directly by e-mail.',
    errorUnavailable: 'The form is temporarily unavailable. Please write to me directly by e-mail.',
    errorRecaptcha: 'We could not verify that you are human. Refresh the page and try again.',
    consent: {
      text: 'I have read the',
      link: 'Privacy policy',
    },
    recaptcha: {
      text: 'This form is protected by reCAPTCHA. The Google',
      privacy: 'Privacy Policy',
      and: 'and',
      terms: 'Terms of Service',
    },
    violations: {
      required: 'This field is required.',
      consent: 'Please confirm you have read the Privacy policy.',
      too_short: 'The value is too short.',
      too_long: 'The value is too long.',
      invalid_email: 'Enter a valid e-mail address.',
    },
  },
  footer: {
    backToTop: 'Back to top',
    privacy: 'Privacy policy',
  },
  privacy: {
    metaTitle: 'Privacy policy',
    metaDescription: 'How personal data submitted through the contact form on arturhaber.pl is processed.',
    title: 'Privacy policy',
    updated: 'Last updated: 29 December 2026',
    sections: [
      {
        title: 'Data controller',
        paragraphs: [
          'The controller of your personal data is Artur Haber. For data protection matters, contact kontakt@arturhaber.pl.',
        ],
      },
      {
        title: 'What data I process and why',
        paragraphs: [
          'When you write to me through the form, I process your name, e-mail address and the content of your message. I use them to reply and to continue the correspondence. I also send an automatic confirmation to your e-mail address.',
          'The legal basis is my legitimate interest in answering your enquiry (Art. 6(1)(f) GDPR) or, when the enquiry concerns entering into a contract, steps taken before the contract is concluded (Art. 6(1)(b) GDPR).',
          'Providing the data is voluntary, but without it I cannot reply to your message.',
        ],
      },
      {
        title: 'How long I keep the data',
        paragraphs: [
          'I keep correspondence for as long as needed to handle it and then until the limitation period for possible claims expires. If we end up working together, data may be kept longer where the law requires it.',
        ],
      },
      {
        title: 'Recipients',
        paragraphs: [
          'Data may be handled by the service providers I use: OVH (API hosting and e-mail) and Vercel (website hosting). They act on my behalf or as independent controllers of their own services. Data is not sold or used for marketing.',
        ],
      },
      {
        title: 'Form protection (reCAPTCHA)',
        paragraphs: [
          'The form is protected by Google reCAPTCHA v3, which tells humans from bots. When you open the contact page, a Google script collects information about your device and behaviour on the page (including IP address, browser data and mouse movements) and sends it to Google, also outside the European Economic Area. Google’s privacy policy and terms of service describe how it is processed.',
          'The legal basis is my legitimate interest in protecting the form against spam and abuse (Art. 6(1)(f) GDPR).',
        ],
      },
      {
        title: 'Cookies and browser storage',
        paragraphs: [
          'The site uses no analytics or marketing cookies and does not track visitors. Your chosen font size, contrast mode and theme are stored only in your browser (localStorage) so the site remembers your settings. They are not sent to the server and you can delete them in your browser settings at any time.',
          'Hosting servers may keep standard technical logs (e.g. IP address, request time) to keep the site secure and working.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You have the right to access, rectify, erase, restrict and port your data, and to object to processing based on legitimate interest. To exercise these rights, write to kontakt@arturhaber.pl.',
          'You may also lodge a complaint with the supervisory authority; in Poland, this is the President of the Personal Data Protection Office (UODO).',
        ],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has been moved.',
    back: 'Back to the home page',
  },
}

export default en
