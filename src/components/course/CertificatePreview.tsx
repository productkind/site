import './CertificatePreview.css'

import { Award } from 'lucide-react'

/**
 * A small, non-interactive version of the course certificate, so learners can
 * see what they'll earn and share on LinkedIn.
 */
export const CertificatePreview = ({
  courseName,
  moduleCount,
  kind,
}: {
  courseName: string
  moduleCount: number
  /** The course type printed above the name. */
  kind: string
}) => (
  <figure className="certificate-preview" aria-label={`Example certificate for ${courseName}`}>
    <div className="certificate-preview__card">
      <div className="certificate-preview__stripe" aria-hidden />
      <img src="/assets/logo.svg" alt="" className="certificate-preview__logo" />
      <div className="certificate-preview__badge">
        <Award aria-hidden />
        <span>Certificate of completion</span>
      </div>
      <p className="certificate-preview__kind">{kind}</p>
      <p className="certificate-preview__name">{courseName}</p>
      <p className="certificate-preview__meta">{moduleCount} modules completed · productkind</p>
      <div className="certificate-preview__linkedin">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
        </svg>
        Add to LinkedIn Profile
      </div>
    </div>
  </figure>
)
