import './PhoneFrame.css'

import type { CSSProperties, ReactNode } from 'react'

/**
 * An iPhone frame around a live web page, ported from the app's PhoneMockup:
 * the metal rail, bezel, side buttons, dynamic island, status bar and home
 * indicator are drawn in CSS, and every measurement scales with the width.
 */
export const PhoneFrame = ({
  width = 'min(340px, 80vw)',
  clock = '9:41',
  className,
  children,
}: {
  width?: string
  clock?: string
  className?: string
  children: ReactNode
}) => (
  <div
    className={['phone-frame', className].filter(Boolean).join(' ')}
    style={{ '--phone-w': width } as CSSProperties}
  >
    <span className="phone-frame__button phone-frame__button--volume" aria-hidden="true" />
    <span className="phone-frame__button phone-frame__button--power" aria-hidden="true" />

    <div className="phone-frame__screen">
      <div className="phone-frame__status" aria-hidden="true">
        <span className="phone-frame__clock">{clock}</span>
        <span className="phone-frame__icons">
          <span className="phone-frame__signal">
            <span />
            <span />
            <span />
            <span />
          </span>
          <svg viewBox="0 0 16 12" className="phone-frame__wifi">
            <path d="M8 11.2 6.1 9.1a2.7 2.7 0 0 1 3.8 0L8 11.2Zm0-4.1a4.9 4.9 0 0 0-3.5 1.4L3.1 7.1a7 7 0 0 1 9.8 0l-1.4 1.4A4.9 4.9 0 0 0 8 7.1Zm0-3.4a8.3 8.3 0 0 0-5.9 2.4L.7 4.7a10.3 10.3 0 0 1 14.6 0l-1.4 1.4A8.3 8.3 0 0 0 8 3.7Z" />
          </svg>
          <span className="phone-frame__battery">
            <span />
          </span>
        </span>
      </div>
      <div className="phone-frame__island" aria-hidden="true" />

      <div className="phone-frame__content">{children}</div>

      <div className="phone-frame__home" aria-hidden="true" />
    </div>
  </div>
)
