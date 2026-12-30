import './BrowserFrame.css'

import type { ReactNode } from 'react'

/** A browser window around a product preview. */
export const BrowserFrame = ({
  url,
  className,
  children,
}: {
  url: string
  className?: string
  children: ReactNode
}) => (
  <div className={['browser-frame', className].filter(Boolean).join(' ')}>
    <div className="browser-frame__bar" aria-hidden="true">
      <span className="browser-frame__dots">
        <span />
        <span />
        <span />
      </span>
      <span className="browser-frame__url">{url}</span>
    </div>
    <div className="browser-frame__content">{children}</div>
  </div>
)
