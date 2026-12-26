import './TechnicalPmDoor.css'

import { TECHNICAL_PM } from '@/components/courses/coursesData'
import { CourseTitleLink } from '@/components/courses/CourseTitleLink'
import { ButtonLink } from '@/components/ui/Button'
import { TECHNICAL_PM_OUTCOMES } from '@/content/technicalPmOutcomes'

import { CheckCircle } from 'lucide-react'

/**
 * The technical PM cohort-based course as a door: what it teaches, and a way
 * to enrol. Shared by the courses and pricing pages.
 */
export const TechnicalPmDoor = () => (
  <article id="technical-pm" className="technical-pm-door">
    <div className="technical-pm-door__header">
      <span className="technical-pm-door__badge">{TECHNICAL_PM.badge}</span>
      <h3 className="technical-pm-door__title">
        <CourseTitleLink to={TECHNICAL_PM.href} title={TECHNICAL_PM.title} />
      </h3>
      <p className="technical-pm-door__text">{TECHNICAL_PM.description}</p>
      <p className="technical-pm-door__text">{TECHNICAL_PM.priceLine}</p>
      <div className="technical-pm-door__actions">
        <ButtonLink to={TECHNICAL_PM.checkoutUrl} size="lg">
          {TECHNICAL_PM.enrolLabel}
        </ButtonLink>
      </div>
    </div>
    <div className="technical-pm-door__body">
      <p className="technical-pm-door__label">What you'll be able to do</p>
      <ul className="technical-pm-door__outcomes">
        {TECHNICAL_PM_OUTCOMES.map((outcome) => (
          <li key={outcome} className="technical-pm-door__outcome">
            <CheckCircle className="technical-pm-door__check" aria-hidden="true" />
            <span>{outcome}</span>
          </li>
        ))}
      </ul>
    </div>
  </article>
)
