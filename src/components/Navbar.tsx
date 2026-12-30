import './Navbar.css'

import { ButtonLink } from '@/components/ui/Button'
import { appUrl } from '@/lib/app'

import { LogIn, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Demo', path: '/demo' },
  { label: 'Courses', path: '/courses' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Newsletter', path: '/newsletter' },
  { label: 'About', path: '/about' },
]

const SIGN_IN_URL = appUrl('/auth?mode=signin')

const NavLink = ({
  path,
  className,
  onClick,
  children,
}: {
  path: string
  className: string
  onClick?: () => void
  children: string
}) =>
  path.startsWith('http') ? (
    <a href={path} className={className} onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link to={path} className={className} onClick={onClick}>
      {children}
    </Link>
  )

type NavbarProps = { variant?: 'default' | 'dark' }

export const Navbar = ({ variant = 'default' }: NavbarProps) => {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (path: string) => location.pathname === path

  return (
    <header className={`navbar navbar--${variant}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="Go to homepage">
          <img src="/assets/logo.svg" alt="productkind logo" />
        </Link>

        <nav className="navbar__desktop" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              path={item.path}
              className={`navbar__link${isActive(item.path) ? ' navbar__link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <ButtonLink to={SIGN_IN_URL} variant="secondary">
            <LogIn />
            <span>Sign in</span>
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="navbar__menu-button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu />
        </button>
      </div>

      {open && (
        <div className="navbar__sheet-overlay" onClick={() => setOpen(false)}>
          <div
            className="navbar__sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="navbar__sheet-close"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>
            <nav className="navbar__mobile" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  path={item.path}
                  onClick={() => setOpen(false)}
                  className={`navbar__mobile-link${
                    isActive(item.path) ? ' navbar__mobile-link--active' : ''
                  }`}
                >
                  {item.label}
                </NavLink>
              ))}
              <ButtonLink to={SIGN_IN_URL} variant="secondary" className="navbar__mobile-sign-in">
                Sign in
              </ButtonLink>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
