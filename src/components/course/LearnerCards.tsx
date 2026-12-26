import './LearnerCards.css'
import './shared.css'

import type { ExcerptPiece, Learner, LearnerPost } from '@/content/learnerProof'

import { ExternalLink, Quote } from 'lucide-react'
import { useState } from 'react'

const initials = (name: string) =>
  name
    .split(' ')
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

const Avatar = ({ learner }: { learner: Learner }) => {
  const [failed, setFailed] = useState(false)
  return (
    <span className="learner-card__avatar">
      {learner.photo && !failed ? (
        <img src={learner.photo} alt={learner.name} onError={() => setFailed(true)} />
      ) : learner.anonymous ? (
        <Quote aria-hidden />
      ) : (
        initials(learner.name)
      )}
    </span>
  )
}

const Person = ({ learner }: { learner: Learner }) => (
  <div className="learner-card__person">
    <Avatar learner={learner} />
    <div className="learner-card__who">
      <p className="learner-card__name">{learner.name}</p>
      <p className="learner-card__role">{learner.role}</p>
    </div>
  </div>
)

/** A verbatim excerpt, with the pieces that carry the proof in the brand highlighter. */
export const Excerpt = ({ pieces }: { pieces: ExcerptPiece[] }) => (
  <p className="learner-card__excerpt">
    {pieces.map((piece, index) =>
      piece.highlight ? (
        <mark key={index} className="learner-card__mark">
          {piece.text}
        </mark>
      ) : (
        <span key={index}>{piece.text}</span>
      ),
    )}
  </p>
)

/** A quote with nothing to link to: in-app feedback, or a workshop feedback form. */
export const FeedbackCard = ({
  learner,
  excerpt,
}: {
  learner: Learner
  excerpt: ExcerptPiece[]
}) => (
  <article className="course-card learner-card learner-card--feedback">
    <Person learner={learner} />
    <Excerpt pieces={excerpt} />
  </article>
)

/**
 * Our card, LinkedIn's anatomy: our title for the card, who wrote the post, a
 * verbatim excerpt with the sentence that carries the proof highlighted, and
 * where to read the rest.
 */
export const PostCard = ({
  post,
  showTitle = true,
}: {
  post: LearnerPost
  showTitle?: boolean
}) => {
  const url = post.postUrl ?? post.learner.postUrl
  return (
    <article className="course-card learner-card learner-card--post">
      {showTitle && <h3 className="learner-card__title">{post.title}</h3>}
      <Person learner={post.learner} />
      <Excerpt pieces={post.excerpt} />
      {post.translatedFrom && (
        <p className="learner-card__translated">(Translated from {post.translatedFrom})</p>
      )}
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="learner-card__link">
          Read the post on LinkedIn
          <ExternalLink aria-hidden="true" />
        </a>
      )}
    </article>
  )
}
