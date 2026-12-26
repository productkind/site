import './CourseUpdatesForm.css'

import { Button } from '@/components/ui/Button'
import { littleParrotUrl } from '@/lib/littleParrot'

import { ArrowRight } from 'lucide-react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface CourseUpdatesFormProps {
  /** Where the form is, so each field has its own id. */
  from: string
  heading: string
  /** What the person gets for their email, in one sentence. */
  promise: string
  className?: string
}

/**
 * One email field for the reader who isn't ready to buy. Looks real, but
 * sign-ups happen on Little Parrot: submitting opens the course page there.
 */
export const CourseUpdatesForm = ({
  from,
  heading,
  promise,
  className,
}: CourseUpdatesFormProps) => {
  const inputId = `course-updates-${from}`

  const submit = (event: FormEvent) => {
    event.preventDefault()
    window.location.href = littleParrotUrl('/courses/technical-foundations-for-product-managers')
  }

  return (
    <form onSubmit={submit} className={['course-updates', className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId} className="course-updates__heading">
        {heading}
      </label>
      <p className="course-updates__promise">{promise}</p>
      <div className="course-updates__row">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          className="course-updates__input"
        />
        <Button
          type="submit"
          size="icon"
          className="course-updates__submit"
          aria-label="Get the emails"
        >
          <ArrowRight />
        </Button>
      </div>
      <p className="course-updates__fine-print">
        We’ll only email you about this course, and every email has an unsubscribe link.{' '}
        <Link to="/privacy-policy">Privacy policy</Link>
      </p>
    </form>
  )
}
