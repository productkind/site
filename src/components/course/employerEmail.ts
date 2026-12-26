/** The pre-written email a learner sends their manager to get a course paid for. */

export interface EmployerEmailCourse {
  /** The full course name, as it appears on the invoice. */
  title: string
  /** The public course page, for the manager to read. */
  url: string
  /** What the learner will be able to do, in the first person ("our product", "I"). */
  outcomes: string[]
  /** "Tuesday 19 January 2027". */
  startsOn: string
  /** "9 February 2027". */
  endsOn: string
  /** One sentence on the format: modules, live sessions, hours a week. */
  format: string
  /** "15 January 2027". */
  enrolmentCloses: string
  /** Fallbacks for before the price has loaded, e.g. "€590" and "15 January 2027". */
  fallbackPrice: string
  fallbackDeadline: string
  /** What the price rises to after the deadline, or null on the last step. */
  fallbackNextPrice: string | null
}

export const buildEmployerEmail = (
  course: EmployerEmailCourse,
  price: { label: string; deadline: string | null; next: string | null },
) => {
  const subject = `Training request: ${course.title}`
  // On the ladder's last step the deadline is the day enrolment closes, with no
  // higher price to beat.
  const priceRises = price.deadline && price.next
  const priceLine = priceRises
    ? `${price.label} including VAT if I enrol by ${price.deadline}, then ${price.next} until enrolment closes on ${course.enrolmentCloses}.`
    : `${price.label} including VAT. Enrolment closes on ${course.enrolmentCloses}.`
  const askLine = priceRises
    ? `Could you approve it before ${price.deadline}, so we get the lower price?`
    : price.deadline
      ? `Could you approve it before enrolment closes on ${course.enrolmentCloses}?`
      : 'Could you approve it?'
  const body = [
    "Hi [manager's name],",
    '',
    `I'd like to take ${course.title}, a three-week cohort-based course from productkind for product managers who work on software. It starts on ${course.startsOn} and ends on ${course.endsOn}.`,
    '',
    "After it I'll be able to:",
    ...course.outcomes.map((outcome) => `- ${outcome}`),
    '',
    course.format,
    '',
    `Cost: ${priceLine} productkind invoices the company, and there's a full refund up to 14 days after the cohort starts.`,
    '',
    `Course page: ${course.url}`,
    '',
    askLine,
    '',
    'Thanks,',
    '[your name]',
  ].join('\n')
  return { subject, body }
}
