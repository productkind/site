import './FeedbackCard.css'

import { Quote } from 'lucide-react'
import { useState } from 'react'

export interface PricingLearner {
  name: string
  role: string
  photo?: string
  /** No name was collected, so the avatar shows a quote mark, not initials. */
  anonymous?: boolean
}

/** One piece of a verbatim excerpt; a piece with `highlight` gets the brand highlighter. */
export interface PricingExcerptPiece {
  text: string
  highlight?: boolean
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

const Avatar = ({ learner }: { learner: PricingLearner }) => {
  const [failed, setFailed] = useState(false)
  return (
    <span className="pricing-feedback__avatar">
      {learner.photo && !failed ? (
        <img src={learner.photo} alt={learner.name} onError={() => setFailed(true)} />
      ) : learner.anonymous ? (
        <Quote className="pricing-feedback__quote-icon" aria-hidden />
      ) : (
        initials(learner.name)
      )}
    </span>
  )
}

/** A quote with nothing to link to: in-app feedback, or a workshop feedback form. */
export const FeedbackCard = ({
  learner,
  excerpt,
}: {
  learner: PricingLearner
  excerpt: PricingExcerptPiece[]
}) => (
  <article className="pricing-feedback">
    <div className="pricing-feedback__person">
      <Avatar learner={learner} />
      <div className="pricing-feedback__who">
        <p className="pricing-feedback__name">{learner.name}</p>
        <p className="pricing-feedback__role">{learner.role}</p>
      </div>
    </div>
    <p className="pricing-feedback__excerpt">
      {excerpt.map((piece, index) =>
        piece.highlight ? (
          <mark key={index} className="pricing-feedback__mark">
            {piece.text}
          </mark>
        ) : (
          <span key={index}>{piece.text}</span>
        ),
      )}
    </p>
  </article>
)
