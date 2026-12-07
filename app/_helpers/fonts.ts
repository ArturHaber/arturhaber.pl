import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'

const geist = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-mono',
  display: 'swap',
  // Only used for small labels, so it does not need to block the first render.
  preload: false,
})

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const fontVariables = `${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`
