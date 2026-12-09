'use client'

import { FormEvent, useId, useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui'
import { siteConfig } from '@/lib/config'
import { submitInquiry } from '@/lib/submit-inquiry'
import { Field, FormError, HoneypotField, inputClass } from './fields'

interface InterestFormProps {
  /** What the person is signing up for; becomes the inquiry's topic and message in Bryan's inbox. */
  topic: string
  /** Page path the no-JS form post redirects back to. */
  sourcePage: string
  submitLabel?: string
  successTitle?: string
  /** Overrides the default "let me know when it opens" message saved with the inquiry. */
  message?: string
  successMessage?: string
  footnote?: string
}

/**
 * Waitlist / "get notified" signup. Saved through the existing inquiries flow as a contact
 * inquiry (no new table, no payments), so it shows up in /admin/inquiries and the notification email.
 */
export function InterestForm({
  topic,
  sourcePage,
  submitLabel = 'Notify Me',
  successTitle = 'You’re on the list',
  message,
  successMessage = 'Thanks! Bryan will email you when it opens.',
  footnote = 'No payment and no commitment. This just tells Bryan you’re interested.',
}: InterestFormProps) {
  const uid = useId()
  const [state, setState] = useState<'idle' | 'submitting' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const baseMessage = message ?? `Interest signup: ${topic}. Please let me know when it opens.`

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const note = String(data.get('details.note') || '').trim()
    setState('submitting')
    setError(null)
    setFieldErrors({})
    const result = await submitInquiry({
      form_type: 'contact',
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      message: note ? `${baseMessage}\n\n${note}` : baseMessage,
      website: String(data.get('website') || ''),
      details: { topic, ...(note ? { note } : {}) },
    })
    if (result.ok) {
      setState('sent')
      return
    }
    setState('idle')
    setError(result.message)
    setFieldErrors(result.fieldErrors || {})
  }

  if (state === 'sent') {
    return (
      <div className="text-center py-6" role="status">
        <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-500 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display text-xl text-brand-900 mb-2">{successTitle}</p>
        <p className="text-brand-600">
          {successMessage} Questions? Call{' '}
          <a href={`tel:${siteConfig.contact.phoneE164}`} className="text-ocean-600 hover:text-ocean-700">
            {siteConfig.contact.phone}
          </a>
          .
        </p>
      </div>
    )
  }

  const id = (name: string) => `${uid}-${name}`

  return (
    <form action="/api/inquiries" method="POST" onSubmit={onSubmit} className="space-y-4 relative text-left">
      <input type="hidden" name="form_type" value="contact" />
      <input type="hidden" name="source_page" value={sourcePage} />
      <input type="hidden" name="message" value={baseMessage} />
      <input type="hidden" name="details.topic" value={topic} />
      <HoneypotField />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Name" htmlFor={id('name')} required error={fieldErrors.name}>
          <input id={id('name')} name="name" type="text" required maxLength={200} autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Email" htmlFor={id('email')} required error={fieldErrors.email}>
          <input id={id('email')} name="email" type="email" required maxLength={320} autoComplete="email" className={inputClass} />
        </Field>
      </div>
      <Field label="Anything Bryan should know?" htmlFor={id('note')} hint="Optional">
        <textarea id={id('note')} name="details.note" rows={2} maxLength={2000} className={inputClass} />
      </Field>
      {error && <FormError message={error} />}
      <Button type="submit" className="w-full" disabled={state === 'submitting'}>
        {state === 'submitting' ? 'Sending…' : submitLabel}
      </Button>
      <p className="text-xs text-brand-600 text-center">{footnote}</p>
    </form>
  )
}
