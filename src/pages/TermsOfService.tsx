import './Legal.css'

import { SEO } from '@/components/SEO'
import { CONTACT_EMAIL } from '@/lib/littleParrot'

import { Link } from 'react-router-dom'

const TermsOfService = () => {
  return (
    <div className="legal">
      <SEO
        title="Terms of Service | productkind"
        description="The productkind terms of service: how accounts work, what a paid course includes, how payment and refunds work, and the rules for using our courses, community and office hours."
        path="/terms-of-service"
      />
      <header className="legal__header">
        <Link to="/" className="legal__logo-link">
          <img src="/assets/logo.svg" alt="productkind logo" className="legal__logo" />
        </Link>
      </header>

      <div className="container legal__container">
        <div className="legal__body">
          <h1 className="legal__h1">Terms of Service</h1>

          <p className="legal__updated">
            <strong>Last updated:</strong> 20th October 2026
          </p>

          <p className="legal__intro">
            Welcome to <strong>productkind</strong>! These Terms of Service ("Terms") set out your
            rights and responsibilities when using our platform.
          </p>

          <div className="legal__sections">
            <section>
              <h2 className="legal__h2">1. Who we are</h2>
              <p className="legal__text">
                productkind is operated by entrepreneurs registered in Portugal.
                <br />
                Contact: <strong>{CONTACT_EMAIL}</strong>
              </p>
            </section>

            <section>
              <h2 className="legal__h2">2. Who can use our services</h2>
              <p className="legal__text legal__text--mb">You may use our services if:</p>
              <ul className="legal__list">
                <li>
                  You are at least <strong>13 years old</strong>.
                </li>
                <li>
                  If you are under <strong>18</strong>, you have permission from your parent or
                  legal guardian.
                </li>
                <li>
                  To make a purchase, you are at least <strong>18 years old</strong>.
                </li>
                <li>You agree to comply with these Terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">3. Our services</h2>
              <ul className="legal__list">
                <li>
                  We provide online courses made of short, self-paced challenges, and toolkit items
                  such as templates, checklists and prompt libraries.
                </li>
                <li>
                  Some of our courses and challenges are free to everyone. The rest are part of{' '}
                  <strong>paid courses</strong>, which you buy with a one-time payment (see section
                  6).
                </li>
                <li>
                  Our courses teach you to use third-party tools, such as Lovable, GitHub and
                  Stripe. These tools have their own terms and prices. We do not control them, and
                  you pay for them separately.
                </li>
                <li>
                  Our courses, toolkit items, community and office hours are for educational
                  purposes only and do not constitute professional advice. You are responsible for
                  the apps and products you build, including their security, the data they collect
                  and the laws that apply to them.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">4. Accounts and usage rules</h2>
              <ul className="legal__list">
                <li>You must provide accurate account information and keep it up to date.</li>
                <li>You may not share your account or login details with others.</li>
                <li>
                  You may use our toolkit items, such as templates and prompts, in your own work.
                  You may not copy, scrape, resell or redistribute our courses or toolkit items to
                  others.
                </li>
                <li>We may suspend or terminate your account if you violate these Terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">5. Intellectual property</h2>
              <ul className="legal__list">
                <li>
                  We own our courses, toolkit items, videos, illustrations and the productkind name
                  and logo, or we have permission to use them.
                </li>
                <li>
                  When you have access to a course, we give you a{' '}
                  <strong>personal, non-transferable licence</strong> to use it for your own
                  learning while your access lasts. You may use toolkit items in your own work, as
                  section 4 describes. Anything you have already used in your own work, such as a
                  filled-in template or a prompt, you may keep using after your access ends.
                </li>
                <li>
                  You own what you create, including your exercise answers, your notes and the apps
                  and products you build. You give us permission to store and process your answers
                  and notes so we can provide our services, including generating feedback on your
                  exercises.
                </li>
                <li>
                  If you send us feedback or ideas, such as suggestions for a course, we may use
                  them to improve productkind without any obligation to you.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">6. Paid courses</h2>
              <ul className="legal__list">
                <li>
                  A paid course is a set of modules in the order you will need them, with their
                  toolkit items, our private community and office hours: monthly office hours for a
                  self-paced course, and the live sessions of your cohort for a cohort-based course.
                </li>
                <li>
                  You pay for a course <strong>once</strong>, in <strong>EUR (€)</strong>, through
                  our payment provider (<strong>Stripe</strong>). It is not a subscription, and we
                  will not charge you again.
                </li>
                <li>
                  Your access starts on the day you pay. The course's <strong>modules</strong> and
                  their toolkit items come with lifetime access. Our private{' '}
                  <strong>community</strong> and the <strong>office hours</strong> can each have an
                  end date.
                </li>
                <li>
                  The course's page and the checkout show how long each part lasts. For a
                  cohort-based course, the office hours are the live sessions of your cohort. Your
                  confirmation email lists your end dates.
                </li>
                <li>
                  When a part of your access ends, you can no longer use that part. If you buy the
                  same course again, each part is extended from its current end date, or from the
                  day you pay if it has already ended.
                </li>
                <li>
                  We update our courses to keep them accurate as the tools they teach change, so the
                  modules and challenges in a course may change while you have access.
                </li>
                <li>
                  We may change the price of a course. A price change does not affect a course you
                  have already bought.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">7. Community and office hours</h2>
              <ul className="legal__list">
                <li>
                  Our community runs on Discord, so Discord's own terms also apply when you use it.
                </li>
                <li>
                  Be kind and respectful to other members. Do not harass anyone, post spam, or share
                  other members' work or personal details outside the community without their
                  permission. We may remove anyone who breaks these rules.
                </li>
                <li>
                  Office hours are monthly online sessions with Kinga and Tamas. We set the date and
                  time of each session and email you the details beforehand. If we have to cancel a
                  session, we will offer another date.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">8. Promotion codes</h2>
              <ul className="legal__list">
                <li>
                  A promotion code lowers the price at checkout. You can use one code per purchase,
                  and a code cannot be exchanged for money.
                </li>
                <li>
                  Each code can have its own conditions, such as an end date or the courses it
                  applies to.
                </li>
                <li>
                  If a code covers the full price, you get the same access as a paid purchase.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">9. Refunds</h2>
              <ul className="legal__list">
                <li>
                  If you change your mind, you can ask for a{' '}
                  <strong>full refund within 14 days</strong>, for any reason. For a self-paced
                  course the 14 days run from the day you buy it. For a cohort-based course they run
                  from the day the cohort starts.
                </li>
                <li>
                  To ask for a refund, email <strong>{CONTACT_EMAIL}</strong> from the email address
                  on your account.
                </li>
                <li>
                  We will refund you within 14 days of your request, to the payment method you used.
                  If you used a promotion code, we refund the amount you paid.
                </li>
                <li>
                  Your access to the course's modules, community and office hours ends when we
                  refund you.
                </li>
                <li>
                  After those 14 days, we do not refund course purchases, except where the law
                  requires it.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">10. Existing monthly subscriptions</h2>
              <ul className="legal__list">
                <li>
                  We no longer sell monthly subscriptions. If you already have one, nothing changes:
                  you keep access to all our courses, toolkit items, the community and office hours.
                </li>
                <li>
                  A monthly subscription renews every month, and Stripe charges you each month until
                  you cancel. You can <strong>cancel at any time</strong> before your next billing
                  date, and you keep access until the end of the month you have paid for. We do not
                  refund the rest of a month you have paid for.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">11. Termination</h2>
              <ul className="legal__list">
                <li>You may close your account at any time by emailing us.</li>
                <li>
                  We reserve the right to suspend or terminate any account that breaches these
                  Terms.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">12. Limitation of liability</h2>
              <ul className="legal__list">
                <li>
                  Our platform is provided "as is". We work to keep it available and accurate, but
                  we do not guarantee that it will always be available or free of errors.
                </li>
                <li>
                  Our courses, toolkit items, community and office hours teach skills. We do not
                  guarantee any particular result, such as your app working as you intend, being
                  secure, attracting customers or earning money.
                </li>
                <li>
                  We are not responsible for third-party tools and services, such as Lovable,
                  GitHub, Stripe, Discord or Google, including their outages, their price changes or
                  the credits you spend on them.
                </li>
                <li>
                  We are not responsible for the apps and products you build, or for any loss they
                  cause.
                </li>
                <li>
                  We are not liable for indirect or consequential loss, such as loss of profits,
                  revenue or business opportunities.
                </li>
                <li>
                  Where we are liable, our total liability to you is limited to the{' '}
                  <strong>amount you paid us in the 12 months</strong> before the claim.
                </li>
                <li>
                  These limits do not apply to harm to anyone's life or health, or to loss we cause
                  on purpose or through gross negligence, and they do not affect your rights as a
                  consumer.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="legal__h2">13. Governing law</h2>
              <p className="legal__text">
                These Terms are governed by the laws of <strong>Portugal</strong>. Any disputes will
                be resolved in Portuguese courts.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">14. Severability</h2>
              <p className="legal__text">
                If a court finds that any part of these Terms is invalid or cannot be enforced, the
                rest of these Terms still applies.
              </p>
            </section>

            <section>
              <h2 className="legal__h2">15. Contact us</h2>
              <p className="legal__text">
                If you have questions about these Terms, email us at{' '}
                <strong>{CONTACT_EMAIL}</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService
