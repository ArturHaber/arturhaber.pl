'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { CONTACT_LIMITS, validateContactMessage } from '@/_helpers/validateContactMessage'
import type { Locale } from '@/types/common'
import type { ContactField, ContactViolation, ContactViolationCode, ContactViolationField } from '@/types/contact'
import LINKS from '@/_helpers/links'
import { getRecaptchaToken, isRecaptchaEnabled, loadRecaptcha } from '@/_helpers/client/recaptcha'
import { ApiRequestError } from '@/_helpers/handleApiResponse'
import { contactFormService } from '@/_services/client/contact_form.service'
import type { Dictionary } from '@/i18n/dictionaries/pl'
import Button from '@/components/design-system/Button'
import useContactFormAnimations from '@/components/contact/useContactFormAnimations'

type Status = 'idle' | 'sending' | 'success' | 'error'
type FieldErrors = Partial<Record<ContactViolationField, ContactViolationCode>>

interface Props {
  locale: Locale
  title: string
  labels: Dictionary['form']
}

const FIELDS: { name: ContactField; type: 'text' | 'email' | 'textarea'; autoComplete: string; maxLength: number }[] = [
  { name: 'name', type: 'text', autoComplete: 'name', maxLength: CONTACT_LIMITS.name.max },
  { name: 'email', type: 'email', autoComplete: 'email', maxLength: CONTACT_LIMITS.email.max },
  { name: 'message', type: 'textarea', autoComplete: 'off', maxLength: CONTACT_LIMITS.message.max },
]

const INPUT_CLASS =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg text-ink transition-colors placeholder:text-ink-muted focus:border-ink focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-danger disabled:opacity-60'

const toFieldErrors = (violations: ContactViolation[]): FieldErrors =>
  violations.reduce<FieldErrors>((errors, { field, code }) => ({ [field]: code, ...errors }), {})

export default function ContactFormClient({ locale, title, labels }: Props) {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const successRef = useContactFormAnimations(status === 'success')

  const focusFirstInvalid = (fieldErrors: FieldErrors) => {
    const first = [...FIELDS.map((field) => field.name), 'consent' as const].find((name) => fieldErrors[name])

    if (first) {
      ;(formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
    }
  }

  const showViolations = (violations: ContactViolation[]) => {
    const fieldErrors = toFieldErrors(violations)
    setErrors(fieldErrors)
    setFormError(labels.errorSummary)
    setStatus('error')
    focusFirstInvalid(fieldErrors)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const values = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
    }
    const validation = validateContactMessage(values)
    const consent = formData.get('consent') === 'on'
    const violations: ContactViolation[] = [
      ...(validation.success ? [] : validation.violations),
      ...(consent ? [] : [{ field: 'consent', code: 'required' } as const]),
    ]

    if (!validation.success || violations.length) {
      showViolations(violations)
      return
    }

    setStatus('sending')
    setErrors({})
    setFormError(null)

    try {
      const recaptchaToken = await getRecaptchaToken()

      await contactFormService.send({
        ...validation.data,
        consent,
        website: String(formData.get('website') ?? ''),
        locale,
        recaptchaToken,
      })
      setStatus('success')
      formRef.current?.reset()
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 422) {
        showViolations(error.violations as ContactViolation[])
        return
      }

      setStatus('error')
      setFormError(
        error instanceof ApiRequestError && error.status === 503
          ? labels.errorUnavailable
          : error instanceof ApiRequestError && error.status === 403
            ? labels.errorRecaptcha
            : labels.errorGeneric,
      )
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setErrors({})
    setFormError(null)
  }

  const isSending = status === 'sending'

  return (
    <section aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="eyebrow">
        {title}
      </h2>

      {status === 'success' ? (
        <div ref={successRef} role="status" className="mt-8 border-t border-ink pt-8">
          <p className="font-serif text-3xl leading-tight md:text-4xl">{labels.successTitle}</p>
          <p className="mt-4 text-ink-muted">{labels.successText}</p>
          <button type="button" onClick={handleReset} className="link-underline mt-8 cursor-pointer pb-0.5 text-sm">
            {labels.sendAnother}
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="mt-6"
          aria-describedby="contact-form-note"
          onFocus={() => void loadRecaptcha().catch(() => undefined)}
        >
          <p id="contact-form-note" className="text-sm text-ink-muted">
            <span aria-hidden="true" className="mr-1 text-danger">
              *
            </span>
            {labels.requiredNote}
          </p>

          {formError && (
            <p role="alert" className="mt-6 border-l-2 border-danger py-1 pl-4 text-sm text-danger">
              {formError}
            </p>
          )}

          <div className="mt-6 space-y-8">
            {FIELDS.map((field) => {
              const error = errors[field.name]
              const inputId = `contact-${field.name}`
              const errorId = `${inputId}-error`
              const commonProps = {
                id: inputId,
                name: field.name,
                required: true,
                maxLength: field.maxLength,
                autoComplete: field.autoComplete,
                disabled: isSending,
                'aria-invalid': error ? true : undefined,
                'aria-describedby': error ? errorId : undefined,
                className: INPUT_CLASS,
              }

              return (
                <div key={field.name}>
                  <label htmlFor={inputId} className="eyebrow block">
                    {labels[field.name]}
                    <span aria-hidden="true" className="ml-1 text-danger">
                      *
                    </span>
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea {...commonProps} rows={6} className={`${INPUT_CLASS} resize-y`} />
                  ) : (
                    <input {...commonProps} type={field.type} />
                  )}
                  {error && (
                    <p id={errorId} className="mt-2 text-sm text-danger">
                      {labels.violations[error]}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="contact-website">{labels.honeypot}</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="mt-8">
            <div className="flex items-start gap-3">
              <input
                id="contact-consent"
                name="consent"
                type="checkbox"
                required
                disabled={isSending}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                className="mt-1 size-5 shrink-0 cursor-pointer accent-accent aria-[invalid=true]:outline-2 aria-[invalid=true]:outline-danger"
              />
              <label htmlFor="contact-consent" className="text-sm leading-relaxed text-ink-muted">
                {labels.consent.text}{' '}
                <Link href={LINKS.PRIVACY[locale]} className="link-underline" target="_blank">
                  {labels.consent.link}
                </Link>
                <span aria-hidden="true" className="ml-1 text-danger">
                  *
                </span>
              </label>
            </div>
            {errors.consent && (
              <p id="contact-consent-error" className="mt-2 text-sm text-danger">
                {labels.violations.consent}
              </p>
            )}
          </div>

          {isRecaptchaEnabled && (
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {labels.recaptcha.text}{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                {labels.recaptcha.privacy}
              </a>{' '}
              {labels.recaptcha.and}{' '}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                {labels.recaptcha.terms}
              </a>
              .
            </p>
          )}

          <Button type="submit" disabled={isSending} className="mt-10">
            {isSending ? labels.sending : labels.submit}
          </Button>
        </form>
      )}
    </section>
  )
}
