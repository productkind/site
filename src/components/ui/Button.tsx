import './Button.css'
import { buttonClassName, type ButtonSize, type ButtonVariant } from './buttonClassName'

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type StyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export const Button = ({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type={type} className={buttonClassName({ variant, size, className })} {...props} />
)

/**
 * A link styled as a button. Site paths ("/pricing") route inside the site;
 * absolute URLs (the Little Parrot app) open as plain links.
 */
export const ButtonLink = ({
  to,
  variant,
  size,
  className,
  children,
  ...props
}: StyleProps & { to: string; children: ReactNode } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href'
  >) => {
  const classes = buttonClassName({ variant, size, className })
  if (/^(https?:|mailto:)/.test(to) || to.startsWith('#')) {
    return (
      <a href={to} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  )
}
