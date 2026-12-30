import './Demo.css'

import { BrowserFrame } from '@/components/demo/BrowserFrame'
import { CoursePlayer } from '@/components/demo/CoursePlayer'
import { PLATFORM_FEATURES } from '@/components/demo/platformFeatures'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'
import { ButtonLink } from '@/components/ui/Button'
import { appUrl } from '@/lib/app'

const Demo = () => (
  <div className="page">
    <SEO
      title="Platform demo: try the course player | productkind"
      description="Click through a shortened lab from our technical course for product managers, in the productkind learning platform: tasks, a quiz, an AI agent exercise and a bug report."
      path="/demo"
    />
    <Navbar />

    <main>
      <section className="container demo__intro">
        <p className="demo__eyebrow">Interactive demo</p>
        <h1 className="demo__title">Try the productkind course player</h1>
        <p className="demo__lead">
          This is a shortened lab from module 2 of the course. A colleague brings you a bug, you
          follow it through the system, ask an AI agent and write it up for the engineers. The
          sample content is real course material; nothing you type is saved.
        </p>
      </section>

      <section className="container demo__player">
        <BrowserFrame url="app.productkind.com">
          <CoursePlayer />
        </BrowserFrame>
      </section>

      <section className="container demo__features">
        <h2 className="demo__features-title">What else is in the platform</h2>
        <ul className="demo__feature-list">
          {PLATFORM_FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="demo__feature">
              <Icon className="demo__feature-icon" aria-hidden="true" />
              <div>
                <h3 className="demo__feature-title">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="demo__actions">
          <ButtonLink to={appUrl('/auth?mode=signup')} size="lg">
            Create a free account
          </ButtonLink>
          <ButtonLink
            to="/courses/technical-foundations-for-product-managers"
            size="lg"
            variant="outline"
          >
            See the course
          </ButtonLink>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default Demo
