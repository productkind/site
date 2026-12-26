import './NewsletterForm.css'

import { Button } from '@/components/ui/Button'
import { littleParrotUrl } from '@/lib/littleParrot'

import type { FormEvent } from 'react'

/**
 * Looks like the newsletter sign-up form, but sign-ups happen on Little
 * Parrot: submitting opens its newsletter page.
 */
export const NewsletterForm = ({
  className,
  variant = 'dark',
}: {
  className?: string
  variant?: 'dark' | 'light'
}) => {
  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    window.location.href = littleParrotUrl('/newsletter')
  }

  return (
    <form
      className={['newsletter-form', `newsletter-form--${variant}`, className]
        .filter(Boolean)
        .join(' ')}
      onSubmit={onSubmit}
    >
      <label className="sr-only" htmlFor={`newsletter-email-${variant}`}>
        Email address
      </label>
      <input
        id={`newsletter-email-${variant}`}
        className="newsletter-form__input"
        type="email"
        name="email"
        placeholder="Your email address"
        autoComplete="email"
      />
      <Button type="submit" variant={variant === 'dark' ? 'dark' : 'default'}>
        Subscribe
      </Button>
    </form>
  )
}
