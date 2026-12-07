import type { NextRequest } from 'next/server'
import { contactData } from '@api/data/contact'
import { MailerNotConfiguredError, sendContactMessage } from '@api/contact/sendContactMessage'
import { validateContactMessage } from '@api/contact/validateContactMessage'
import { apiError, apiSuccess, handleGet } from '@/_helpers/server/apiResponse'
import { contactService } from '@/_services/server/contact.service'

const MAX_BODY_BYTES = 16 * 1024

export async function GET(request: NextRequest) {
  return handleGet(request, contactService.get)
}

export async function POST(request: NextRequest) {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return apiError(413, 'Payload Too Large', 'The message is too large.')
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return apiError(415, 'Unsupported Media Type', 'Send the message as application/json.')
  }

  let body: unknown

  try {
    body = await request.json()
  } catch {
    return apiError(400, 'Bad Request', 'Request body must be valid JSON.')
  }

  // Honeypot filled in: pretend success so bots do not retry.
  if (typeof body === 'object' && body !== null && 'website' in body && body.website) {
    return apiSuccess({ sent: true })
  }

  const validation = validateContactMessage(body)

  if (!validation.success) {
    return apiError(422, 'Unprocessable Content', 'Some fields are invalid.', validation.violations)
  }

  try {
    await sendContactMessage(validation.data, contactData.email)
    return apiSuccess({ sent: true })
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      console.error(error.message)
      return apiError(503, 'Service Unavailable', 'The contact form is not configured yet.')
    }

    console.error('POST /api/contact failed:', error)
    return apiError(502, 'Bad Gateway', 'The message could not be delivered.')
  }
}
