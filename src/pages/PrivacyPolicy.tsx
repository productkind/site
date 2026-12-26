import './Legal.css'

import { SEO } from '@/components/SEO'
import { CONTACT_EMAIL } from '@/lib/littleParrot'

import { Link } from 'react-router-dom'

const PrivacyPolicy = () => {
  return (
    <div className="legal">
      <SEO
        title="Privacy Policy | productkind"
        description="How productkind collects, uses, stores and protects your personal data, which third-party services we rely on, and the rights you have over your information."
        path="/privacy-policy"
      />
      <header className="legal__header">
        <Link to="/" className="legal__logo-link">
          <img src="/assets/logo.svg" alt="productkind logo" className="legal__logo" />
        </Link>
      </header>

      <div className="container legal__container">
        <div className="legal__body">
          <h1 className="legal__h1">Privacy Policy</h1>

          <p className="legal__updated">
            <strong>Last updated:</strong> 20th October 2026
          </p>

          <p className="legal__intro">
            This Privacy Policy explains how <strong>productkind</strong> collects, uses, shares,
            and protects your personal information.
          </p>

          <div className="legal__sections">
            <section>
              <h2 className="legal__h2">1. Who we are</h2>
              <p className="legal__text">
                productkind is operated by entrepreneurs registered in Portugal. We are responsible
                for the personal data described in this policy.
                <br />
                Contact: <strong>{CONTACT_EMAIL}</strong>
              </p>
            </section>

            <section>
              <h2 className="legal__h2">2. What information we collect</h2>
              <p className="legal__text legal__text--mb">We may collect:</p>
              <ul className="legal__list">
                <li>
                  <strong>Account information:</strong> name, email address, password. If you sign
                  in with Google, Google shares your name and email address with us.
                </li>
                <li>
                  <strong>Profile and onboarding answers:</strong> optional details such as a
                  nickname, your role and the type of company you work for.
                </li>
                <li>
                  <strong>Learning data:</strong> your progress through courses, your answers to
                  exercises, your notes, the feedback you send us about a course or challenge, your
                  answers to the feedback forms we link to in our emails, and the certificates you
                  earn.
                </li>
                <li>
                  <strong>Purchase information:</strong> the course you bought, the price you paid,
                  any promotion code you used, your access end dates, and the billing name and
                  address you enter at checkout. If you have an existing monthly subscription, we
                  keep the same details for it. Your card details are processed by{' '}
                  <strong>Stripe</strong>; we do not see or store them.
                </li>
                <li>
                  <strong>Self-assessment and waitlist information:</strong> if you take a
                  self-assessment, such as the Technical Product Confidence Self-Assessment, we
                  store your email address, name, answers and result so we can email you your
                  report. If you join a waitlist, we store your email address and where you signed
                  up.
                </li>
                <li>
                  <strong>Usage data:</strong> device information, IP address, location, the website
                  or campaign link that brought you to us, and how you use the platform, collected
                  via <strong>PostHog</strong> analytics.
                </li>
                <li>
                  <strong>Scholarship data:</strong> background details you share with us via Google
                  Forms.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">3. How we use your information</h2>
              <p className="legal__text legal__text--mb">We use your data to:</p>
              <ul className="legal__list">
                <li>
                  Provide your account and your access to the courses, toolkit items, community and
                  office hours you have bought.
                </li>
                <li>
                  Process payments for courses and existing monthly subscriptions, and handle
                  refunds.
                </li>
                <li>
                  Send you emails about your account and purchases, such as your purchase
                  confirmation, office hours invitations and reminders before your access ends.
                </li>
                <li>
                  Send you course reminders and updates about productkind. You can unsubscribe from
                  these at any time.
                </li>
                <li>
                  Give you feedback on some exercises. When you submit an answer to a writing or
                  prompting exercise, we send it to <strong>Anthropic</strong>'s Claude AI model to
                  generate feedback.
                </li>
                <li>
                  Improve our courses and website through usage analytics, session recordings,
                  surveys, and experiments where different visitors see different versions of a
                  page.
                </li>
                <li>Review scholarship applications.</li>
                <li>Respond to your enquiries.</li>
                <li>Fulfil our legal obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">4. Legal basis for processing (GDPR)</h2>
              <p className="legal__text legal__text--mb">We process your data based on:</p>
              <ul className="legal__list">
                <li>
                  <strong>Performance of a contract</strong>, e.g. providing your account, courses,
                  community and office hours, taking payments and handling refunds.
                </li>
                <li>
                  <strong>Your consent</strong>, e.g. for scholarships or our newsletter.
                </li>
                <li>
                  <strong>Our legitimate interests</strong>, e.g. using analytics and experiments to
                  improve our courses and website.
                </li>
                <li>
                  <strong>Legal obligations</strong>, e.g. accounting records.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">5. Special category data</h2>
              <p className="legal__text">
                We may collect background information you provide for scholarships. This is optional
                and used only for evaluating scholarship eligibility, with your consent.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">6. Community and office hours</h2>
              <ul className="legal__list">
                <li>
                  Our community runs on <strong>Discord</strong>. When you join, Discord processes
                  your data under its own privacy policy. We and the other members can see your
                  Discord profile and what you post. We use the name and email address on your
                  productkind account to check who has access, and we remove members whose access
                  has ended.
                </li>
                <li>
                  Office hours take place on <strong>Google Meet</strong>, so Google processes your
                  name, email address and anything you share during the call under its own privacy
                  policy. We use your email address to send you the invitation. We do not record
                  office hours sessions.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">7. Sharing your information</h2>
              <p className="legal__text legal__text--mb">
                We share information only as necessary with:
              </p>
              <ul className="legal__list">
                <li>
                  <strong>Supabase</strong> to host our database and handle logins.
                </li>
                <li>
                  <strong>Cloudflare</strong> to host our website.
                </li>
                <li>
                  <strong>Stripe</strong> for secure payment processing.
                </li>
                <li>
                  <strong>Mailtrap</strong> to send our emails.
                </li>
                <li>
                  <strong>PostHog</strong> for usage analytics, session recordings and surveys.
                </li>
                <li>
                  <strong>Anthropic</strong> to generate feedback on your exercise answers.
                </li>
                <li>
                  <strong>Google</strong> for signing in with Google, Google Forms for waitlists and
                  scholarships, Google Meet for office hours, and the fonts on our website.
                </li>
                <li>
                  <strong>Tally</strong> for the feedback forms we link to in our emails.
                </li>
                <li>
                  <strong>Discord</strong> for our community.
                </li>
                <li>
                  <strong>Vimeo</strong> for the videos in our courses and on our website.
                </li>
                <li>
                  <strong>Substack</strong> if you sign up for our newsletter on our newsletter
                  page.
                </li>
              </ul>
              <p className="legal__text legal__text--mt">
                We do not sell your data to third parties.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">8. Data transfers</h2>
              <p className="legal__text">
                We store our database in the <strong>EU</strong> (Ireland), and PostHog stores our
                analytics data in the EU. Some of our other providers, such as Stripe, Anthropic and
                Google, are based in the US and may process your data there. When your data is
                transferred outside the EU, it is protected by the safeguards GDPR requires, such as
                the EU's standard contractual clauses or the EU-US Data Privacy Framework.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">9. How we protect your information</h2>
              <p className="legal__text legal__text--mb">
                We implement reasonable measures to safeguard your data, including:
              </p>
              <ul className="legal__list">
                <li>
                  Secure cloud hosting (<strong>Cloudflare</strong> and <strong>Supabase</strong>)
                </li>
                <li>Staff access controls</li>
                <li>
                  Encryption of payment information by our payment provider (<strong>Stripe</strong>
                  )
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">10. How long we keep your data</h2>
              <ul className="legal__list">
                <li>We keep your personal data for as long as you have an account.</li>
                <li>
                  We keep purchase and billing records for as long as accounting and tax law
                  requires, even after you close your account.
                </li>
                <li>
                  We keep session recordings for <strong>90 days</strong>.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">11. Cookies and similar technologies</h2>
              <ul className="legal__list">
                <li>
                  We use your browser's storage to keep you logged in, remember your progress and
                  remember how you found us.
                </li>
                <li>
                  PostHog uses cookies and your browser's storage to recognise you between visits,
                  for analytics, session recordings and experiments.
                </li>
                <li>Embedded Vimeo videos may set their own cookies.</li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">12. Your rights</h2>
              <p className="legal__text legal__text--mb">You have the right to:</p>
              <ul className="legal__list">
                <li>Access and update your personal data in your account.</li>
                <li>Request deletion of your data.</li>
                <li>
                  Withdraw your consent at any time, for example by unsubscribing from our emails,
                  or by emailing us.
                </li>
                <li>Object to processing based on our legitimate interests, such as analytics.</li>
                <li>
                  If you are under GDPR, you have the right to data portability, restriction of
                  processing, and to lodge a complaint with your local data protection authority. In
                  Portugal, this is the Comissão Nacional de Proteção de Dados (CNPD).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">13. Children's privacy</h2>
              <ul className="legal__list">
                <li>
                  Users must be at least <strong>13</strong>.
                </li>
                <li>
                  If you are under <strong>18</strong>, you must have parental or guardian consent
                  to use our platform.
                </li>
                <li>Parents may contact us to review or delete a child's data.</li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">14. Changes to this policy</h2>
              <p className="legal__text">
                We may update this Privacy Policy from time to time. Significant changes will be
                notified on our website.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">15. Contact us</h2>
              <p className="legal__text">
                If you have questions about this Privacy Policy or wish to exercise your rights,
                email <strong>{CONTACT_EMAIL}</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
