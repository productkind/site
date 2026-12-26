import './Footer.css'

import { NewsletterForm } from '@/components/NewsletterForm'

import { Link } from 'react-router-dom'

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4c.667.667 1.6 2.4 4 2.4" />
  </svg>
)

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4h-11a4 4 0 0 0-4 4Z" />
    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
  </svg>
)

const SubstackIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M4.2 4.4h15.6v1.8H4.2V4.4zm0 4.2h15.6v1.8H4.2V8.6zm0 4.2v8.8l7.8-3.9 7.8 3.9v-8.8H4.2z" />
  </svg>
)

const socials = [
  {
    href: 'https://www.linkedin.com/company/littleparrot/',
    label: 'Follow us on LinkedIn',
    Icon: LinkedinIcon,
  },
  {
    href: 'https://www.instagram.com/by_productkind/',
    label: 'Follow us on Instagram',
    Icon: InstagramIcon,
  },
  {
    href: 'https://www.tiktok.com/@littleparrot.app',
    label: 'Follow us on TikTok',
    Icon: TikTokIcon,
  },
  {
    href: 'https://www.youtube.com/@productkind',
    label: 'Subscribe on YouTube',
    Icon: YouTubeIcon,
  },
  {
    href: 'https://productkind.substack.com/?utm_source=productkind&utm_content=footer',
    label: 'Read us on Substack',
    Icon: SubstackIcon,
  },
]

const links = [
  { to: '/scholarship', label: 'Open Wings Scholarship' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/terms-of-service', label: 'Terms of Service' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
]

export const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__brand">
        <img src="/assets/logo-invert.svg" alt="productkind logo" className="footer__logo" />
        <p className="footer__muted">Technical skills for product managers and founders.</p>
      </div>

      <div className="footer__socials">
        {socials.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label={label}
          >
            <Icon className="footer__social-icon" />
          </a>
        ))}
      </div>

      <div className="footer__badge">
        <a
          target="_blank"
          href="https://betalist.com/startups/little-parrot?utm_campaign=badge-little-parrot&utm_medium=badge&utm_source=badge-featured"
          rel="noopener noreferrer"
        >
          <img
            alt="productkind - Technical skills for product managers and founders | BetaList"
            width="156"
            height="54"
            src="https://betalist.com/badges/featured?id=127882&theme=gray"
          />
        </a>
      </div>

      <div className="footer__newsletter">
        <p className="footer__newsletter-title">productkind news</p>
        <p className="footer__muted footer__small">
          You'll be the first to know when we launch new courses and other updates. Monthly, plus
          the occasional extra. Unsubscribe any time.
        </p>
        <NewsletterForm />
        <p className="footer__fine-print">
          Protected by reCAPTCHA. Google's{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
            Terms of Service
          </a>{' '}
          apply.
        </p>
      </div>

      <div className="footer__bottom">
        <div className="footer__links">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="footer__link">
              {link.label}
            </Link>
          ))}
        </div>
        <p className="footer__muted footer__small">
          © 2026 productkind. Built with care for busy builders everywhere.
        </p>
      </div>
    </div>
  </footer>
)
