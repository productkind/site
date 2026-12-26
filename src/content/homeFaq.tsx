import type { FaqItem } from '@/components/FAQSection'
import { CONTACT_EMAIL } from '@/lib/littleParrot'

/** The brand FAQ items that matter to the cohort buyer, in the order they ask them. */
export const homeFaq: (FaqItem & { text: string })[] = [
  {
    value: 'need-to-code',
    question: 'Do I need to know how to code?',
    answer:
      "No. You don't need any coding knowledge to start. You'll run, change and fix real software. The course doesn't try to turn you into a developer.",
    text: "No. You don't need any coding knowledge to start. You'll run, change and fix real software. The course doesn't try to turn you into a developer.",
  },
  {
    value: 'founder-or-pm',
    question: "I'm a founder, not a product manager. Is the course for me?",
    answer: (
      <p>
        If engineers build your product and you want to take part in the technical decisions, the{' '}
        <a href="/courses/technical-foundations-for-product-managers">
          technical product manager course
        </a>{' '}
        is for you. The first cohort starts in January 2027, and its first module, on using GitHub
        to work with AI agents, is free.
      </p>
    ),
    text: 'If engineers build your product and you want to take part in the technical decisions, the technical product manager course is for you. The first cohort starts in January 2027, and its first module, on using GitHub to work with AI agents, is free.',
  },
  {
    value: 'company-pays',
    question: 'Can my company pay?',
    answer: (
      <p>
        Yes. We issue an invoice, with your company's tax number on it if you need it. Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we'll sort it out.
      </p>
    ),
    text: `Yes. We issue an invoice, with your company's tax number on it if you need it. Email ${CONTACT_EMAIL} and we'll sort it out.`,
  },
  {
    value: 'refund',
    question: "What's the refund policy?",
    answer: (
      <p>
        14 days from the day the cohort starts, no questions asked. Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we refund the full amount.
      </p>
    ),
    text: `14 days from the day the cohort starts, no questions asked. Email ${CONTACT_EMAIL} and we refund the full amount.`,
  },
  {
    value: 'access-length',
    question: 'How long do I have access?',
    answer:
      'You get lifetime access to the modules and exercises, and the live office hours of your cohort.',
    text: 'You get lifetime access to the modules and exercises, and the live office hours of your cohort.',
  },
  {
    value: 'cost',
    question: 'How much does it cost?',
    answer: (
      <p>
        €590 for the founding cohort, until enrolment closes on 15 January 2027, and €800 from the
        second cohort, VAT included. The first module is free, so you can try it before you buy.
        Check our <a href="/pricing">Pricing page</a> to see what's included.
      </p>
    ),
    text: '€590 for the founding cohort, until enrolment closes on 15 January 2027, and €800 from the second cohort, VAT included. The first module is free, so you can try it before you buy.',
  },
]
