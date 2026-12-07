import { handleApiResponse } from '@/_helpers/handleApiResponse'
import type { ContactMessage, ContactViolation } from '@api/types/contact'

const SEND_PATH = '/api/contact'

async function send(message: ContactMessage & { website: string }) {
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
