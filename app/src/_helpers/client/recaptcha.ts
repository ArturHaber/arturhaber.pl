const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
const ACTION = 'contact'

interface Grecaptcha {
  ready: (callback: () => void) => void
  execute: (siteKey: string, options: { action: string }) => Promise<string>
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha
  }
}

export const isRecaptchaEnabled = Boolean(SITE_KEY)

let loading: Promise<void> | null = null

export function loadRecaptcha(): Promise<void> {
  if (!SITE_KEY) {
    return Promise.resolve()
  }

  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')

    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      loading = null
      reject(new Error('reCAPTCHA failed to load'))
    }
    document.head.appendChild(script)
  })

  return loading
}

export async function getRecaptchaToken(): Promise<string | null> {
  if (!SITE_KEY) {
    return null
  }

  await loadRecaptcha()

  const grecaptcha = window.grecaptcha

  if (!grecaptcha) {
    throw new Error('reCAPTCHA is not available')
  }

  return new Promise((resolve, reject) => {
    grecaptcha.ready(() => grecaptcha.execute(SITE_KEY, { action: ACTION }).then(resolve, reject))
  })
}
