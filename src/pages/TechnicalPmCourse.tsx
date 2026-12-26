import './TechnicalPmCourse.css'

import { BuiltByFounders } from '@/components/course/BuiltByFounders'
import { CertificatePreview } from '@/components/course/CertificatePreview'
import {
  CourseBuyButton,
  CourseFacts,
  CourseOfferRow,
  StickyBuyBar,
} from '@/components/course/CoursePurchasePanel'
import { CourseUpdatesForm } from '@/components/course/CourseUpdatesForm'
import { EmployerEmailLink } from '@/components/course/EmployerEmailDialog'
import { FeedbackCard } from '@/components/course/LearnerCards'
import '@/components/course/shared.css'
import { TeacherCards } from '@/components/course/TeacherCards'
import { FAQSection } from '@/components/FAQSection'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { SEO } from '@/components/SEO'
import { techPmHeroFeedback, techPmTeacherFeedback } from '@/content/learnerProof'
import {
  COHORT_START,
  ENROLMENT_CLOSES,
  FACTS,
  FAQ,
  HERO_BULLETS,
  HOW_IT_WORKS,
  INCLUDES,
  type Lab,
  MODULES,
  PAGE_PATH,
  PERSONAS,
  PREREQUISITES,
  PRICE_FOUNDING,
  PRICE_FULL,
  REFUND_LINE,
  SEO_DESCRIPTION,
  SEO_TITLE,
  SITE_URL,
  TEACHERS,
  WEEKS,
  WHY,
} from '@/content/technicalPmCourse'
import { CONTACT_EMAIL } from '@/lib/littleParrot'

import { Award, Bot, CheckCircle, Laptop, ShieldCheck, Video } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    teaches: MODULES.map((module) => module.title),
    provider: { '@type': 'Organization', name: 'productkind', url: SITE_URL },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      startDate: '2027-01-19',
      endDate: '2027-02-09',
    },
    offers: [
      {
        '@type': 'Offer',
        price: '590',
        priceCurrency: 'EUR',
        priceValidUntil: '2027-01-15',
        category: 'Founding cohort',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.text ?? item.answer },
    })),
  },
]

const LabList = ({ labs }: { labs: Lab[] }) => (
  <ul className="tpm-labs">
    {labs.map((lab) => {
      const Icon = lab.agent ? Bot : Laptop
      return (
        <li key={lab.text} className="tpm-labs__item">
          <Icon aria-hidden="true" />
          <span>
            {lab.agent && <b>AI agent: </b>}
            {lab.text}
          </span>
        </li>
      )
    })}
  </ul>
)

const TechnicalPmCourse = () => {
  const offerRef = useRef<HTMLDivElement>(null)

  return (
    <div className="page">
      <SEO title={SEO_TITLE} description={SEO_DESCRIPTION} path={PAGE_PATH} jsonLd={jsonLd} />
      <Navbar />

      <main>
        {/* Hero: the promise and the outcomes on the left, the facts and the offer on the right */}
        <section className="container tpm-hero">
          <nav aria-label="Breadcrumb" className="tpm-hero__breadcrumb">
            <Link to="/courses">Courses</Link>
          </nav>
          <div className="tpm-hero__grid">
            <div className="tpm-hero__copy">
              <p className="tpm-hero__kicker">Cohort-based course</p>
              <h1 className="tpm-hero__title">
                <span className="course-highlight">
                  Hands-on Technical Skills for Product Managers
                </span>{' '}
                to Work with Engineers &amp; AI Agents
              </h1>
              <p className="tpm-hero__lead">
                You know what your product does, but not yet how it works. In this hands-on course
                you run a real web app in a development environment on your laptop, and in every
                module a colleague brings you a new case to crack, so you can participate in
                technical discussions with confidence.
              </p>
              <p className="course-eyebrow tpm-hero__outcomes-label">What you’ll be able to do</p>
              <div className="tpm-hero__outcomes">
                {HERO_BULLETS.map((bullet) => (
                  <div key={bullet} className="tpm-hero__outcome">
                    <CheckCircle className="course-check" aria-hidden="true" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="tpm-hero__aside">
              <CourseFacts facts={FACTS} className="tpm-hero__facts" />
              <div ref={offerRef}>
                <CourseOfferRow refund={REFUND_LINE} secondary={<EmployerEmailLink />} />
              </div>
            </div>
          </div>

          <BuiltByFounders />

          <div className="tpm-hero__feedback">
            <p className="course-eyebrow tpm-hero__feedback-label">Feedback from our workshops</p>
            <div className="tpm-hero__feedback-grid">
              {techPmHeroFeedback().map((item, index) => (
                <FeedbackCard key={index} learner={item.learner} excerpt={item.excerpt} />
              ))}
            </div>
          </div>
        </section>

        {/* Why the course exists, and what the three weeks are like */}
        <section className="tpm-section tpm-section--tinted">
          <div className="container">
            <div className="tpm-why">
              <div>
                <h2 className="tpm-why__title">{WHY.title}</h2>
                <div className="tpm-why__paragraphs">
                  {WHY.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="course-card tpm-why__card">
                <h3 className="tpm-card-title">{WHY.listTitle}</h3>
                <ul className="tpm-why__list">
                  {WHY.list.map((item) => (
                    <li key={item.text} className="tpm-why__item">
                      <span aria-hidden="true">{item.emoji}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* The course: a linear list of the modules under their week */}
        <section className="tpm-section">
          <div className="container">
            <div className="tpm-section__intro">
              <h2 className="tpm-section__title">The course</h2>
              <p className="tpm-section__lead">
                For three weeks you’re the newest product manager at Animal Inc., a company that
                sells a CRM. You run a real open-source CRM in a development environment on your
                laptop, and in every module a colleague or a customer brings you a case to crack.
                Then you apply the learnings on your own product at work. A free first module, then
                two modules a week.
              </p>
            </div>
            <ol className="tpm-timeline">
              {WEEKS.map((week) => {
                const modules = MODULES.filter((module) => module.when === week.key)
                return (
                  <li key={week.key} className="tpm-timeline__week">
                    <span aria-hidden="true" className="tpm-timeline__dot" />
                    <h3 className="tpm-timeline__label">{week.label}</h3>
                    <p className="tpm-timeline__note">{week.note}</p>
                    {week.live && (
                      <div className="course-card tpm-timeline__card tpm-timeline__live">
                        <p className="course-eyebrow tpm-timeline__eyebrow">
                          <Video aria-hidden="true" />
                          Live session
                        </p>
                        <h4 className="tpm-timeline__title">{week.live.title}</h4>
                        <p className="tpm-timeline__strong">{week.live.when}</p>
                        {week.live.text && (
                          <p className="tpm-timeline__muted tpm-timeline__live-text">
                            {week.live.text}
                          </p>
                        )}
                      </div>
                    )}
                    <ol className="tpm-timeline__modules">
                      {modules.map((module) => (
                        <li key={module.title} className="course-card tpm-timeline__card">
                          <p className="course-eyebrow tpm-timeline__eyebrow">
                            Module {MODULES.indexOf(module) + 1}
                          </p>
                          <h4 className="tpm-timeline__title">{module.title}</h4>
                          {module.after && (
                            <p className="tpm-timeline__strong tpm-timeline__after">
                              {module.after}
                            </p>
                          )}
                          {module.does && <p className="tpm-timeline__muted">{module.does}</p>}
                          {module.outcomes && (
                            <div className="tpm-timeline__block">
                              <p className="tpm-timeline__outcomes-label">
                                By the end, you’ll be able to:
                              </p>
                              <ul className="tpm-timeline__outcomes">
                                {module.outcomes.map((outcome) => (
                                  <li key={outcome.title}>
                                    <b className="tpm-timeline__outcome-title">{outcome.title}</b>
                                    <span className="course-muted">{outcome.text}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {module.labs && (
                            <div className="tpm-timeline__block">
                              <LabList labs={module.labs} />
                            </div>
                          )}
                          {module.mondayMove && (
                            <p className="tpm-timeline__monday">
                              <b>Monday move:</b> {module.mondayMove}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                    {week.setup && (
                      <div className="course-card tpm-timeline__card tpm-timeline__setup">
                        <p className="course-eyebrow tpm-timeline__eyebrow">Setup</p>
                        <h4 className="tpm-timeline__title">{week.setup.title}</h4>
                        <p className="tpm-timeline__muted tpm-timeline__setup-text">
                          {week.setup.text}
                        </p>
                        <LabList labs={week.setup.labs} />
                      </div>
                    )}
                  </li>
                )
              })}
              <li className="tpm-timeline__week tpm-timeline__week--finish">
                <span aria-hidden="true" className="tpm-timeline__dot tpm-timeline__dot--finish" />
                <div className="course-card tpm-timeline__card tpm-timeline__certificate">
                  <div>
                    <p className="course-eyebrow tpm-timeline__eyebrow">
                      <Award aria-hidden />
                      When you finish
                    </p>
                    <h3 className="tpm-timeline__title tpm-timeline__title--tight">
                      Course certificate
                    </h3>
                    <p className="tpm-timeline__muted">
                      Finish the course and add your certificate to your LinkedIn profile.
                    </p>
                  </div>
                  <CertificatePreview
                    courseName={SEO_TITLE}
                    moduleCount={MODULES.length}
                    kind="Cohort-based course"
                  />
                </div>
              </li>
            </ol>
            <p className="tpm-section__footnote">
              Details may change as we develop the course, you can influence it, just email us at{' '}
              {CONTACT_EMAIL}.
            </p>
          </div>
        </section>

        {/* What it costs: one offer, the later price as a footnote */}
        <section className="tpm-section tpm-section--tinted">
          <div className="container">
            <div className="tpm-section__intro">
              <h2 className="tpm-section__title">What it costs</h2>
              <p className="tpm-section__lead">
                The course costs {PRICE_FULL} from the second cohort. The founding cohort pays less,
                because you join before anyone has finished it and we’ll ask you for feedback.
              </p>
            </div>
            <div className="tpm-price">
              <div className="course-card">
                <div className="tpm-price__stripe" />
                <div className="tpm-price__body">
                  <p className="course-eyebrow">Founding cohort · enrol by {ENROLMENT_CLOSES}</p>
                  <p className="tpm-price__amounts">
                    <span className="tpm-price__amount">{PRICE_FOUNDING}</span>
                    <s className="tpm-price__full">{PRICE_FULL}</s>
                    <span className="tpm-price__saving">€210 off</span>
                  </p>
                  <p className="tpm-price__vat">VAT included</p>
                  <CourseBuyButton size="full" />
                  <p className="tpm-price__refund-row">
                    <span className="tpm-price__refund">
                      <ShieldCheck aria-hidden />
                      {REFUND_LINE}
                    </span>
                    <EmployerEmailLink />
                  </p>
                </div>
              </div>
              <div className="tpm-price__side">
                <div>
                  <p className="course-eyebrow tpm-price__includes-label">Includes</p>
                  <ul className="tpm-price__includes">
                    {INCLUDES.map((item) => (
                      <li key={item} className="tpm-price__include">
                        <CheckCircle className="course-check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <dl className="tpm-price__later">
                  <div className="tpm-price__later-row">
                    <dt>From the second cohort</dt>
                    <dd>{PRICE_FULL}</dd>
                  </div>
                </dl>
                <p className="tpm-price__company">
                  Paying through your company? Email{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we’ll send an invoice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How the course works */}
        <section className="tpm-section">
          <div className="container">
            <h2 className="tpm-section__title tpm-section__title--spaced">How the course works</h2>
            <div className="tpm-grid-3">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.title} className="course-card tpm-plain-card">
                  <h3 className="tpm-card-title tpm-card-title--sm-gap">{item.title}</h3>
                  <p className="tpm-plain-card__text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who teaches it */}
        <section className="tpm-section tpm-section--tinted">
          <div className="container">
            <div className="tpm-section__intro">
              <h2 className="tpm-section__title">Who teaches it</h2>
              <p className="tpm-section__lead">
                We design and build every module ourselves and run the live sessions.
              </p>
            </div>
            <TeacherCards teachers={TEACHERS} className="tpm-narrow" />
            <div className="tpm-narrow tpm-teacher-feedback">
              <p className="course-eyebrow tpm-teacher-feedback__label">
                Feedback from our workshops
              </p>
              <div className="tpm-grid-2">
                {techPmTeacherFeedback.map((item, index) => (
                  <FeedbackCard key={index} learner={item.learner} excerpt={item.excerpt} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who it is for */}
        <section className="tpm-section">
          <div className="container">
            <div className="tpm-section__intro tpm-section__intro--short">
              <h2 className="tpm-section__title">Is this course for you?</h2>
              <p className="tpm-section__lead">
                In our research with product managers, the same sentence kept coming up: “sometimes
                it does feel like I’m the least knowledgeable person in the room.” If that sounds
                familiar, here’s what changes: three weeks later you know how your product works
                under the surface, and you can follow a technical discussion and take part in it.
              </p>
            </div>
            <div className="tpm-grid-2 tpm-narrow">
              <div className="course-card tpm-plain-card">
                <h3 className="tpm-card-title">It’s for</h3>
                <ul className="tpm-bullets">
                  {PERSONAS.map((persona) => (
                    <li key={persona}>{persona}</li>
                  ))}
                </ul>
              </div>
              <div className="course-card tpm-plain-card">
                <h3 className="tpm-card-title">Not really, if</h3>
                <ul className="tpm-bullets">
                  <li>
                    You want to move into an engineering role. This course won’t teach you to write
                    code.
                  </li>
                  <li>
                    You already run your app in a development environment and read your team’s code.
                    Most of it might feel familiar.
                  </li>
                </ul>
              </div>
            </div>
            <div className="tpm-narrow tpm-needs">
              <h3 className="tpm-needs__title">What you need</h3>
              <div className="tpm-grid-3">
                {PREREQUISITES.map((item) => (
                  <div key={item.title} className="course-card tpm-plain-card">
                    <h4 className="tpm-needs__item-title">{item.title}</h4>
                    <p className="tpm-plain-card__text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ, kept as visible headings so the questions are indexable */}
        <section className="tpm-section tpm-section--tinted">
          <div className="container">
            <h2 className="tpm-section__title tpm-section__title--spaced">
              Frequently asked questions
            </h2>
            <div className="tpm-faq">
              <FAQSection items={FAQ} name="tpm-faq" />
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="tpm-section">
          <div className="container">
            <div className="course-card tpm-closing">
              <h2 className="tpm-closing__title">Join the January cohort</h2>
              <p className="tpm-closing__text">
                The cohort starts on {COHORT_START}, and the free first module opens before then.
              </p>
              <CourseBuyButton />
              <p className="tpm-closing__secondary">
                <EmployerEmailLink />
              </p>
              <CourseUpdatesForm
                from="tpm-page-footer"
                heading="Not ready to enrol?"
                promise={`Leave your email and we’ll remind you before enrolment closes on ${ENROLMENT_CLOSES}, and send you the free first module when it’s ready.`}
                className="tpm-closing__form"
              />
            </div>
          </div>
        </section>

        <StickyBuyBar watch={offerRef} secondary={<EmployerEmailLink />} />
      </main>

      <Footer />
    </div>
  )
}

export default TechnicalPmCourse
