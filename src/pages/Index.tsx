import './Index.css'

import { BuiltByFounders } from '@/components/course/BuiltByFounders'
import {
  CourseBuyButton,
  CourseFacts,
  CourseOfferRow,
  StickyBuyBar,
} from '@/components/course/CoursePurchasePanel'
import { EmployerEmailLink } from '@/components/course/EmployerEmailDialog'
import { FeedbackCard, PostCard } from '@/components/course/LearnerCards'
import '@/components/course/shared.css'
import { TeacherCards } from '@/components/course/TeacherCards'
import { FAQSection } from '@/components/FAQSection'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'
import { ButtonLink } from '@/components/ui/Button'
import { homeFaq } from '@/content/homeFaq'
import {
  teachingFeedback,
  teachingPosts,
  techPmHeroFeedback,
  workshopQuotes,
} from '@/content/learnerProof'
import {
  FACTS,
  HOW_IT_WORKS,
  MODULES,
  PAGE_PATH,
  REFUND_LINE,
  TEACHERS,
  WEEKS,
} from '@/content/technicalPmCourse'
import { TECHNICAL_PM_OUTCOMES } from '@/content/technicalPmOutcomes'

import { Brain, CheckCircle, DoorOpen, Hand, Heart } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.text },
  })),
}

const reasons = [
  {
    icon: Hand,
    title: 'Hands-on, always',
    description: 'You run, change and fix real software in every module.',
  },
  {
    icon: Brain,
    title: 'Short lessons you remember',
    description:
      'Short challenges built on spaced practice and retrieval, so you can still do it a month later.',
  },
  {
    icon: DoorOpen,
    title: 'No gatekeeping',
    description: 'Simple wording, no assumed knowledge, and every question welcome.',
  },
  {
    icon: Heart,
    title: 'Open Wings Scholarship',
    description: 'Every course sold helps fund free access for someone shut out by circumstance.',
    href: '/scholarship',
    linkLabel: 'Apply',
  },
]

/**
 * The homepage sells the cohort-based course for product managers: the offer
 * in the hero, the course in brief, who teaches it and what learners say.
 */
const Index = () => {
  const offerRef = useRef<HTMLDivElement>(null)

  // Scroll to the About section when another page links to it.
  const location = useLocation()
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('scrollTo') === 'about') {
      setTimeout(() => {
        document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location])

  return (
    <div className="page">
      <SEO
        title="Understand the Software Behind Your Product | productkind"
        description="A three-week cohort-based course for product managers without an engineering background: run a real product, ship a fix, test an API and use AI agents."
        path="/"
        jsonLd={faqJsonLd}
      />
      <Navbar />

      <main>
        {/* Hero: the promise and the outcomes on the left, the facts and the offer on the right */}
        <section className="container home-hero">
          <div className="home-hero__grid">
            <div className="home-hero__copy">
              <p className="home-hero__kicker">Cohort-based course for product managers</p>
              <h1 className="home-hero__title">
                <span className="course-highlight">
                  Understand the software behind your product,
                </span>
                <span className="home-hero__title-rest">without becoming an engineer</span>
              </h1>
              <p className="home-hero__lead">
                You know what your product does, but not yet how it works. In this hands-on course
                you run a real web app in a development environment on your laptop, and in every
                module a colleague brings you a new case to crack. You’ll build the technical
                judgement to speak with confidence and spot risk early.
              </p>
              <p className="course-eyebrow home-hero__outcomes-label">What you’ll be able to do</p>
              <div className="home-hero__outcomes">
                {TECHNICAL_PM_OUTCOMES.map((bullet) => (
                  <div key={bullet} className="home-hero__outcome">
                    <CheckCircle className="course-check" aria-hidden="true" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="home-hero__aside">
              <CourseFacts facts={FACTS} className="home-hero__facts" />
              <div ref={offerRef}>
                <CourseOfferRow refund={REFUND_LINE} secondary={<EmployerEmailLink />} />
              </div>
              <p className="home-hero__course-link">
                <Link to={PAGE_PATH} className="course-link">
                  See the full course page
                </Link>
              </p>
            </div>
          </div>

          <BuiltByFounders />

          <div className="home-hero__feedback">
            <p className="course-eyebrow home-hero__feedback-label">Feedback from our workshops</p>
            <div className="home-hero__feedback-grid">
              {techPmHeroFeedback().map((item, index) => (
                <FeedbackCard key={index} learner={item.learner} excerpt={item.excerpt} />
              ))}
            </div>
          </div>
        </section>

        {/* The course in brief */}
        <section className="home-section">
          <div className="container">
            <div className="home-section__intro">
              <h2 className="home-section__title">The course</h2>
              <p className="home-section__lead">
                Three weeks as the newest product manager at Animal Inc., in a real open-source CRM
                running in a development environment on your laptop. A free first module, then two
                modules a week. In each one a colleague brings you a case to crack, and afterwards
                you do a short task on your own product.
              </p>
            </div>
            <ol className="home-timeline">
              {WEEKS.map((week) => {
                const modules = MODULES.filter((module) => module.when === week.key)
                return (
                  <li key={week.key} className="home-timeline__week">
                    <span aria-hidden="true" className="home-timeline__dot" />
                    <h3 className="home-timeline__label">{week.label}</h3>
                    <p className="home-timeline__note">
                      {week.note}
                      {week.live && (
                        <span className="home-timeline__live">
                          {week.live.title}: {week.live.when}
                        </span>
                      )}
                    </p>
                    <ol className="home-timeline__modules">
                      {modules.map((module) => (
                        <li key={module.title} className="course-card home-timeline__module">
                          <p className="course-eyebrow home-timeline__module-number">
                            Module {MODULES.indexOf(module) + 1}
                          </p>
                          <p className="home-timeline__module-title">{module.title}</p>
                        </li>
                      ))}
                    </ol>
                  </li>
                )
              })}
            </ol>
            <div className="home-section__cta">
              <ButtonLink to={PAGE_PATH} size="lg" variant="outline">
                See the full course
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* How the course works */}
        <section className="home-section home-section--tinted">
          <div className="container">
            <h2 className="home-section__title home-section__title--spaced">
              How the course works
            </h2>
            <div className="home-how">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.title} className="course-card home-how__card">
                  <h3 className="home-how__title">{item.title}</h3>
                  <p className="home-how__text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who teaches it */}
        <section className="home-section">
          <div className="container">
            <div className="home-section__intro">
              <h2 className="home-section__title">Who teaches it</h2>
              <p className="home-section__lead">
                We design and build every module ourselves and run the live office hours.
              </p>
            </div>
            <TeacherCards teachers={TEACHERS} className="home-narrow" />
          </div>
        </section>

        {/* What learners say about how we teach */}
        <section className="home-section home-section--tinted">
          <div className="container home-wide">
            <div className="home-section__intro">
              <h2 className="home-section__title">What learners say about how we teach</h2>
              <p className="home-section__lead home-section__lead--lg">
                In their own words, from LinkedIn posts, course feedback and workshop forms. Nobody
                was paid to write any of it.
              </p>
            </div>
            <div className="home-proof">
              {teachingPosts.map((post) => (
                <PostCard key={post.learner.name} post={post} showTitle={false} />
              ))}
              {teachingFeedback.map((item) => (
                <FeedbackCard
                  key={item.learner.name}
                  learner={item.learner}
                  excerpt={item.excerpt}
                />
              ))}
              {workshopQuotes.map((item, index) => (
                <FeedbackCard key={index} learner={item.learner} excerpt={item.excerpt} />
              ))}
            </div>
          </div>
        </section>

        {/* Your company can pay */}
        <section className="home-section">
          <div className="container">
            <div className="course-card home-employer">
              <h2 className="home-employer__title">Your company can pay for it</h2>
              <p className="home-employer__text">
                Most companies have a training budget for exactly this. We invoice your company, and
                the pre-written email for your manager lists what you’ll be able to do, how much
                time it takes, what it costs and when the price goes up.
              </p>
              <CourseBuyButton />
              <p className="home-employer__secondary">
                <EmployerEmailLink />
              </p>
            </div>
          </div>
        </section>

        {/* Why we exist */}
        <section id="about-section" className="home-section home-section--tinted">
          <div className="container">
            <div className="home-about__intro">
              <h2 className="home-section__title">Why we exist</h2>
              <p className="home-about__lead">
                AI means a woman with an idea can build the product herself, without investors or
                developers. Yet only 14% of people building on Lovable are women. We want to change
                that.
                <br />
                Our mission is to help women build their own products, and their own income, with
                AI.
              </p>
            </div>
            <div className="home-reasons">
              {reasons.map((reason) => (
                <div key={reason.title} className="course-card home-reasons__card">
                  <div className="home-reasons__icon">
                    <reason.icon aria-hidden="true" />
                  </div>
                  <h3 className="home-reasons__title">{reason.title}</h3>
                  <p className="home-reasons__text">{reason.description}</p>
                  {reason.href && (
                    <Link to={reason.href} className="course-link home-reasons__link">
                      {reason.linkLabel}
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <p className="home-about__closing">
              Everyone is welcome here. We just make sure the room is built for the people who are
              usually missing from it.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="home-section">
          <div className="container home-faq">
            <h2 className="home-faq__title">Frequently asked questions</h2>
            <FAQSection items={homeFaq} name="home-faq" />
          </div>
        </section>

        <StickyBuyBar watch={offerRef} secondary={<EmployerEmailLink />} />
      </main>

      <Footer />
    </div>
  )
}

export default Index
