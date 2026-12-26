import { buildEmployerEmail } from './employerEmail'
import './EmployerEmailDialog.css'

import { Button, ButtonLink } from '@/components/ui/Button'
import { EMPLOYER_EMAIL } from '@/content/technicalPmCourse'

import { Check, Copy, Mail, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const email = buildEmployerEmail(EMPLOYER_EMAIL, {
  label: EMPLOYER_EMAIL.fallbackPrice,
  deadline: EMPLOYER_EMAIL.fallbackDeadline,
  next: EMPLOYER_EMAIL.fallbackNextPrice,
})
const mailto = `mailto:?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`

/**
 * "Ask your employer to pay": a text link beside a buy button that opens a
 * pre-written email to the learner's manager.
 */
export const EmployerEmailLink = ({ className }: { className?: string }) => {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className={['employer-email__trigger', className].filter(Boolean).join(' ')}
        onClick={() => setOpen(true)}
      >
        Ask your employer to pay
      </button>
      {open && (
        <div className="employer-email__overlay" onClick={() => setOpen(false)}>
          <div
            className="employer-email__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="employer-email-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="employer-email__close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>
            <div className="employer-email__header">
              <h2 id="employer-email-title" className="employer-email__title">
                Ask your employer to pay for it
              </h2>
              <p className="employer-email__description">
                An email for your manager with what you’ll learn, what it costs and when enrolment
                closes. Copy it, change the bits in brackets and send it. We invoice your company
                once you enrol.
              </p>
            </div>
            <div className="employer-email__body">
              <p className="employer-email__subject">Subject: {email.subject}</p>
              <pre className="employer-email__text">{email.body}</pre>
            </div>
            <div className="employer-email__actions">
              <Button onClick={copy} className="employer-email__action">
                {copied ? <Check /> : <Copy />}
                {copied ? 'Copied' : 'Copy the email'}
              </Button>
              <ButtonLink to={mailto} variant="outline" className="employer-email__action">
                <Mail />
                Open in your email app
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
