import './OpenWingsScholarship.css'

import { ButtonLink } from '@/components/ui/Button'
import { CONTACT_EMAIL } from '@/lib/littleParrot'

import { Award, BookOpen, Check, Users, Wrench } from 'lucide-react'

const APPLY_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeuvYiJB7wm7q7Ef9dWEtCONpb0w_z7wqVNVku1bG2t-S22kg/viewform?usp=header'

const targetGroups = [
  'Women and girls with limited access to education',
  'Refugees or displaced people',
  'People from low-income or underfunded regions',
  'Early-career learners with financial barriers',
  'Caregivers, single parents, or anyone with limited time or support',
  'Social impact workers and students without a learning budget',
  'LGBTQIA+ people in environments lacking safety or support',
  'Anyone shut out by circumstance, not by lack of motivation',
]

const steps = [
  {
    title: 'Fill in a short form',
    body: 'A few questions about your context and what you want to build. No proof, no documents.',
  },
  {
    title: 'We review applications weekly',
    body: 'Kinga and Tamas read every application themselves.',
  },
  {
    title: 'You get free access to a course',
    body: 'The same modules, toolkit, community and office hours a paying learner gets.',
  },
]

const included = [
  { icon: BookOpen, text: 'Lifetime access to every module in the course' },
  {
    icon: Wrench,
    text: 'The toolkit items that go with it: prompts to copy, checklists, templates and setup guides',
  },
  {
    icon: Users,
    text: 'Our private community and monthly office hours with Kinga and Tamas, for 6 months',
  },
  { icon: Award, text: 'A certificate when you finish' },
]

const ApplyButton = ({ size = 'xl' }: { size?: 'xl' | 'lg' }) => (
  <ButtonLink to={APPLY_URL} size={size} target="_blank" rel="noopener noreferrer">
    Apply for the scholarship
  </ButtonLink>
)

/** The Open Wings Scholarship page: who it's for, how it works, what you get. */
export const OpenWingsScholarship = () => (
  <>
    <section className="scholarship__hero">
      <div className="container scholarship__hero-inner">
        <p className="scholarship__eyebrow">Open Wings Scholarship</p>
        <h1 className="scholarship__title">
          <span className="scholarship__highlight">Learning should be for everyone</span>
        </h1>
        <p className="scholarship__lead">
          Every course sold helps fund free access for someone who can't pay for one. If money or
          circumstance stands between you and building with AI, apply. No need to prove anything,
          just share your context.
        </p>
        <ApplyButton />
        <p className="scholarship__hint">
          A short form, a few questions. We review applications weekly.
        </p>
      </div>
    </section>

    <section className="scholarship__band">
      <div className="container scholarship__columns">
        <div className="scholarship__card">
          <h2 className="scholarship__card-title">Who it's for</h2>
          <p className="scholarship__card-intro">
            We prioritise people with limited access to education, including:
          </p>
          <ul className="scholarship__groups">
            {targetGroups.map((group) => (
              <li key={group} className="scholarship__group">
                <Check className="scholarship__check" aria-hidden="true" />
                <span>{group}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="scholarship__card">
          <h2 className="scholarship__card-title">How it works</h2>
          <ol className="scholarship__steps">
            {steps.map((step, index) => (
              <li key={step.title} className="scholarship__step">
                <span className="scholarship__step-number">{index + 1}</span>
                <div>
                  <p className="scholarship__step-title">{step.title}</p>
                  <p className="scholarship__step-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>

    <section className="scholarship__included">
      <div className="container scholarship__included-inner">
        <div className="scholarship__included-heading">
          <h2 className="scholarship__section-title">What you get</h2>
          <p className="scholarship__section-lead">
            Exactly what a paying learner gets. Nothing is cut down.
          </p>
        </div>
        <ul className="scholarship__included-list">
          {included.map((item) => (
            <li key={item.text} className="scholarship__included-item">
              <span className="scholarship__included-icon">
                <item.icon aria-hidden="true" />
              </span>
              <span className="scholarship__included-text">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="scholarship__band">
      <div className="container scholarship__closing-inner">
        <div className="scholarship__card scholarship__closing">
          <h2 className="scholarship__section-title">Apply, and tell us what you want to build</h2>
          <p className="scholarship__closing-text">
            The form takes a few minutes. If anything is unclear, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="scholarship__email">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <ApplyButton />
        </div>
      </div>
    </section>
  </>
)
