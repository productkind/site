import { PAGE_PATH, PRICE_FOUNDING, TECHNICAL_PM_SLUG } from '@/content/technicalPmCourse'
import { littleParrotUrl } from '@/lib/littleParrot'

/** The technical PM course as the courses and pricing pages list it. */
export const TECHNICAL_PM = {
  title: 'Hands-on Technical Skills for Product Managers to Work with Engineers & AI Agents',
  href: PAGE_PATH,
  description:
    'Learn how the parts of software work together, so you can have more informed discussions with engineers, assess technical decisions and work with them confidently.',
  badge: 'Cohort-based course · Starts 19 January 2027',
  priceLine:
    '€590 founding price until enrolment closes on 15 January. €800 from the second cohort. Prices include VAT.',
  enrolLabel: `Enrol · ${PRICE_FOUNDING}`,
  /** Checkout needs the real app, so enrolling happens on Little Parrot. */
  checkoutUrl: littleParrotUrl(
    `/journey-checkout?${new URLSearchParams({ journey: TECHNICAL_PM_SLUG, returnTo: PAGE_PATH })}`,
  ),
}

/** The heading above the technical PM card on the courses page. */
export const COHORT_TITLE = 'Cohort-based course'
export const COHORT_TEXT =
  'A group of PMs, practical modules and live office hours with Kinga and Tamas. The modules in between are self-paced, so you work through them whenever you have time.'
