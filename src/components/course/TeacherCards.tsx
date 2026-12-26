import './shared.css'
import './TeacherCards.css'

import type { Teacher } from '@/content/teachers'

/** One card per teacher: photo, name linked to LinkedIn, role, bio and the talks a buyer can check. */
export const TeacherCards = ({
  teachers,
  className,
}: {
  teachers: Teacher[]
  className?: string
}) => (
  <div className={['teacher-cards', className].filter(Boolean).join(' ')}>
    {teachers.map((teacher) => (
      <div key={teacher.name} className="course-card teacher-cards__card">
        <div className="teacher-cards__head">
          <img
            src={teacher.photo}
            alt={teacher.name}
            width={128}
            height={128}
            className="teacher-cards__photo"
          />
          <div className="teacher-cards__who">
            <h3 className="teacher-cards__name">
              <a href={teacher.linkedin} target="_blank" rel="noopener noreferrer">
                {teacher.name}
              </a>
            </h3>
            <p className="course-eyebrow">{teacher.role}</p>
          </div>
        </div>
        <div className="teacher-cards__bio">
          {teacher.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="course-eyebrow teacher-cards__talks-label">Spoken at</p>
        <p className="teacher-cards__talks">
          {teacher.talks.map((talk, index) => (
            <span key={talk.event}>
              {index > 0 && <span aria-hidden="true"> · </span>}
              <a href={talk.href} target="_blank" rel="noopener noreferrer" className="course-link">
                {talk.event}
              </a>
            </span>
          ))}
        </p>
      </div>
    ))}
  </div>
)
