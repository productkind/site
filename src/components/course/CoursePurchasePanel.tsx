import './CoursePurchasePanel.css'
import './shared.css'

import { ButtonLink } from '@/components/ui/Button'
import type { ButtonSize } from '@/components/ui/buttonClassName'
import {
  CHECKOUT_URL,
  PRICE_DEADLINE,
  PRICE_FOUNDING,
  PRICE_FULL,
  PRICE_STEP_LABEL,
} from '@/content/technicalPmCourse'

import { ShieldCheck } from 'lucide-react'
import { type ReactNode, type RefObject, useEffect, useState } from 'react'

export interface CourseFact {
  label: string
  value: string
}

/** The scannable facts of a course (format, start, effort), as plain label and value rows. */
export const CourseFacts = ({ facts, className }: { facts: CourseFact[]; className?: string }) => (
  <dl className={['course-facts', className].filter(Boolean).join(' ')}>
    {facts.map((fact) => (
      <div key={fact.label} className="course-facts__row">
        <dt className="course-eyebrow">{fact.label}</dt>
        <dd className="course-facts__value">{fact.value}</dd>
      </div>
    ))}
  </dl>
)

interface CourseBuyButtonProps {
  verb?: string
  size?: ButtonSize
  variant?: 'default' | 'outline'
  /** Leave the price off the label where it is shown right beside the button. */
  showPrice?: boolean
  className?: string
}

/** "Enrol for €590", into the Little Parrot checkout. */
export const CourseBuyButton = ({
  verb = 'Enrol',
  size = 'lg',
  variant = 'default',
  showPrice = true,
  className,
}: CourseBuyButtonProps) => (
  <ButtonLink to={CHECKOUT_URL} size={size} variant={variant} className={className}>
    {showPrice ? `${verb} for ${PRICE_FOUNDING}` : verb}
  </ButtonLink>
)

interface CourseOfferRowProps {
  verb?: string
  /** A text link shown under the button, e.g. "Ask your employer to pay". */
  secondary?: ReactNode
  refund: string
}

/** The offer: price and deadline, then the button and the refund line. */
export const CourseOfferRow = ({ verb = 'Enrol', secondary, refund }: CourseOfferRowProps) => (
  <div className="course-offer">
    <div>
      <p className="course-offer__prices">
        <span className="course-offer__price">{PRICE_FOUNDING}</span>
        <s className="course-offer__full-price">{PRICE_FULL}</s>
      </p>
      <p className="course-offer__note">
        {PRICE_STEP_LABEL} price until {PRICE_DEADLINE}, then {PRICE_FULL}. VAT included.
      </p>
    </div>
    <div className="course-offer__actions">
      <CourseBuyButton verb={verb} className="course-offer__button" />
      <p className="course-offer__refund-row">
        <span className="course-offer__refund">
          <ShieldCheck aria-hidden />
          {refund}
        </span>
        {secondary}
      </p>
    </div>
  </div>
)

interface StickyBuyBarProps {
  verb?: string
  /** The hero's offer row: the bar appears once it has scrolled out of view. */
  watch: RefObject<HTMLElement | null>
  /** A text link beside the button, hidden on narrow phones. */
  secondary?: ReactNode
}

/**
 * A thin bar fixed to the bottom of the screen with the price, the deadline
 * and the buy button, shown once the hero's offer has scrolled away.
 */
export const StickyBuyBar = ({ verb = 'Enrol', watch, secondary }: StickyBuyBarProps) => {
  const [offerVisible, setOfferVisible] = useState(true)

  useEffect(() => {
    const element = watch.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => setOfferVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [watch])

  if (offerVisible) return null

  return (
    <>
      {/* Keeps the page's last section clear of the bar. */}
      <div aria-hidden className="sticky-buy-bar__spacer" />
      <div className="sticky-buy-bar">
        <div className="container sticky-buy-bar__inner">
          <div className="sticky-buy-bar__text">
            <p className="sticky-buy-bar__price">
              {PRICE_FOUNDING}
              <span className="sticky-buy-bar__step">{` · ${PRICE_STEP_LABEL}`}</span>
            </p>
            <p className="sticky-buy-bar__deadline">until {PRICE_DEADLINE}</p>
          </div>
          <div className="sticky-buy-bar__actions">
            {secondary && <span className="sticky-buy-bar__secondary">{secondary}</span>}
            <CourseBuyButton verb={verb} size="default" className="sticky-buy-bar__button" />
          </div>
        </div>
      </div>
    </>
  )
}
