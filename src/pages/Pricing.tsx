import './Pricing.css'

import { TechnicalPmDoor } from '@/components/courses/TechnicalPmDoor'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { FeedbackCard } from '@/components/pricing/FeedbackCard'
import { moldovaWorkshopFeedback, pricingFeedback } from '@/components/pricing/pricingFeedback'
import { SEO } from '@/components/SEO'

import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Pricing = () => (
  <div className="page">
    <SEO
      title="Pricing: Hands-on Technical Skills for Product Managers | productkind"
      description="Our course is a one-time payment: lifetime access to every module and toolkit item, plus the live office hours of your cohort."
      path="/pricing"
    />
    <Navbar />

    <main>
      <section className="pricing__header">
        <div className="container">
          <h1 className="pricing__title">One payment, lifetime access</h1>
          <p className="pricing__lead">
            Our course is a one-time payment, and its first module is free, so you can try it before
            you buy.
          </p>
        </div>
      </section>

      <section className="pricing__section">
        <div className="container pricing__narrow">
          <TechnicalPmDoor />
        </div>
        <div className="container pricing__narrow pricing__proof">
          <h2 className="pricing__proof-title">What learners say</h2>
          <div className="pricing__proof-grid">
            <FeedbackCard learner={pricingFeedback.learner} excerpt={pricingFeedback.excerpt} />
            <FeedbackCard
              learner={moldovaWorkshopFeedback.learner}
              excerpt={moldovaWorkshopFeedback.excerpt}
            />
          </div>
        </div>
      </section>

      <section className="pricing__section">
        <div className="container pricing__impact-container">
          <div className="pricing__impact">
            <div className="pricing__impact-icon">
              <Heart />
            </div>
            <div>
              <h3 className="pricing__impact-title">You're building more than your own future</h3>
              <p className="pricing__impact-text">
                Every course you buy helps sponsor free access for someone facing financial or
                structural barriers to learning.
              </p>
              <p className="pricing__impact-text pricing__impact-text--spaced">
                Can't afford a course right now?{' '}
                <Link to="/scholarship" className="pricing__impact-link">
                  Apply for the Open Wings Scholarship
                </Link>
                . No proof required, just share your context.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
)

export default Pricing
