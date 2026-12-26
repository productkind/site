import type { PricingExcerptPiece, PricingLearner } from '@/components/pricing/FeedbackCard'

type Feedback = { learner: PricingLearner; excerpt: PricingExcerptPiece[] }

/** In-app completion feedback. Quotes are verbatim. */
export const pricingFeedback: Feedback = {
  learner: {
    name: 'Sesha Kadakia',
    role: 'Founder and CEO, Tangify',
    photo: '/learners/sesha-kadakia.jpg',
  },
  excerpt: [
    {
      text: 'The bite-sized breakdowns of core concepts were really helpful, they made the course very digestible and easy to understand. Also loved the quizzes for reinforcing concepts. ',
    },
    { text: "Fantastic course, may be the best I've seen so far!", highlight: true },
  ],
}

/** Tech Women Summit Moldova, October 2026: Tamas's workshop, feedback relayed by the organiser. */
export const moldovaWorkshopFeedback: Feedback = {
  learner: {
    name: 'Workshop attendee',
    role: 'Tech Women Summit, Chișinău, October 2026',
    anonymous: true,
  },
  excerpt: [
    { text: 'Everyone in the room felt ' },
    { text: 'safe and encouraged to ask any type of question.', highlight: true },
    {
      text: ' It was funny, it was inspiring, it was something new, interactive and definitely useful.',
    },
  ],
}
