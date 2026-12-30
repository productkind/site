import { PLATFORM_FEATURES } from './platformFeatures'
import './PlatformSection.css'

import { ButtonLink } from '@/components/ui/Button'

export const PlatformSection = () => (
  <section className="platform" id="platform">
    <div className="container">
      <div className="platform__intro">
        <p className="platform__eyebrow">The productkind platform</p>
        <h2 className="platform__title">Learn by doing, in the app</h2>
        <p className="platform__lead">
          Every module runs in our learning platform, from the first case to the certificate. This
          is what it does, and you can try a lab from the course in the demo.
        </p>
      </div>

      <ul className="platform__features">
        {PLATFORM_FEATURES.map(({ Icon, title, text }) => (
          <li key={title} className="platform__feature">
            <span className="platform__feature-icon" aria-hidden="true">
              <Icon />
            </span>
            <h3 className="platform__feature-title">{title}</h3>
            <p className="platform__feature-text">{text}</p>
          </li>
        ))}
      </ul>

      <div className="platform__cta">
        <ButtonLink to="/demo" size="lg" variant="outline">
          Try the demo
        </ButtonLink>
      </div>
    </div>
  </section>
)
