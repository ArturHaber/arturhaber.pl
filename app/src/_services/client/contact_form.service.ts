import { handleApiResponse } from '@/_helpers/handleApiResponse'
import type { Locale } from '@/types/common'
import type { ContactMessage, ContactViolation } from '@/types/contact'

const SEND_PATH = '/api/contact'

async function send(
  message: ContactMessage & { consent: boolean; website: string; locale: Locale; recaptchaToken: string | null },
) {
  const response = await fetch(SEND_PATH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(message),
  })

  return handleApiResponse<{ sent: true }, ContactViolation>(response)
}

export const contactFormService = {
  send,
}
