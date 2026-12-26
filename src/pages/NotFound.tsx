import './NotFound.css'

import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'
import { ButtonLink } from '@/components/ui/Button'

const NotFound = () => (
  <div className="page">
    <SEO
      title="Page Not Found | productkind"
      description="This page does not exist. Head back to the productkind homepage to find the course."
      path={null}
      noIndex
    />
    <Navbar />

    <main className="not-found">
      <section className="container not-found__inner">
        <div className="not-found__art" aria-hidden="true">
          <img src="/assets/logo.svg" alt="" />
        </div>

        <div className="not-found__text">
          <p className="not-found__code">404</p>
          <h1 className="not-found__title">Nothing to find here</h1>
          <p className="not-found__lead">The link may be broken, or the page may have moved.</p>
          <div className="not-found__actions">
            <ButtonLink to="/" size="lg">
              Back to the homepage
            </ButtonLink>
            <ButtonLink to="/courses" size="lg" variant="outline">
              Browse courses
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default NotFound
