import './CourseTitleLink.css'

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * A course card title that links to the course page, with an arrow after the
 * last word. The last word and the arrow are kept together, so on a phone the
 * arrow ends the title instead of dropping onto a line of its own.
 */
export const CourseTitleLink = ({ to, title }: { to: string; title: string }) => {
  const lastSpace = title.lastIndexOf(' ')
  const head = lastSpace === -1 ? '' : title.slice(0, lastSpace + 1)
  const tail = lastSpace === -1 ? title : title.slice(lastSpace + 1)
  return (
    <Link to={to} className="course-title-link">
      {head}
      <span className="course-title-link__tail">
        {tail}
        <ArrowRight className="course-title-link__arrow" aria-hidden />
      </span>
    </Link>
  )
}
